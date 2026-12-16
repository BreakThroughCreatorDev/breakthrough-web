import { ConflictException, Injectable, Logger, NotFoundException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { randomUUID } from 'crypto';
import { slugify } from '../common/constants';
import { DatabaseService, isUuid, UNIQUE_VIOLATION } from '../database/database.service';
import { imageUrl } from '../uploads/uploads.controller';
import { UploadsService } from '../uploads/uploads.service';
import { CreateWorkDto, UpdateWorkDto, WorkImageDto } from './dto/work.dto';
import { PLACEHOLDER_WORKS } from './placeholder-works';
import { WorkImage, WorkRow } from './work.schema';

// API field name -> column name. Only these fields can be written.
const COLUMNS = {
  title: 'title',
  slug: 'slug',
  category: 'category',
  summary: 'summary',
  body: 'body',
  coverImage: 'cover_image',
  gallery: 'gallery',
  client: 'client',
  link: 'link',
  duration: 'duration',
  year: 'year',
  services: 'services',
  featured: 'featured',
  largeTile: 'large_tile',
  order: 'sort_order',
  placeholderArt: 'placeholder_art',
  published: 'published',
} as const;
type Field = keyof typeof COLUMNS;
const JSON_FIELDS = new Set<Field>(['coverImage', 'gallery']);

const LIST_ORDER = 'ORDER BY sort_order ASC, created_at DESC';

@Injectable()
export class WorksService {
  private readonly log = new Logger(WorksService.name);

  constructor(
    private readonly db: DatabaseService,
    private readonly uploads: UploadsService,
    private readonly config: ConfigService,
  ) {}

  // ---------- Reading ----------

  async listPublished() {
    const rows = await this.db.query<WorkRow>(`SELECT * FROM works WHERE published ${LIST_ORDER}`);
    return rows.map((r) => this.toJson(r));
  }

  async getPublishedBySlug(slug: string) {
    const [row] = await this.db.query<WorkRow>('SELECT * FROM works WHERE slug = $1 AND published', [slug.toLowerCase()]);
    if (!row) throw new NotFoundException('Project not found');
    return this.toJson(row);
  }

  async listAll() {
    const rows = await this.db.query<WorkRow>(`SELECT * FROM works ${LIST_ORDER}`);
    return rows.map((r) => this.toJson(r));
  }

  async getById(id: string) {
    return this.toJson(await this.findRow(id));
  }

  // ---------- Writing ----------

  async create(dto: CreateWorkDto) {
    const data = this.clean({ ...dto, slug: dto.slug || slugify(dto.title), ...this.images(dto) });
    const fields = Object.keys(data) as Field[];
    const cols = ['id', ...fields.map((f) => COLUMNS[f])];
    const values = [randomUUID(), ...fields.map((f) => this.param(f, data[f]))];
    try {
      const [row] = await this.db.query<WorkRow>(
        `INSERT INTO works (${cols.join(', ')}) VALUES (${cols.map((_, i) => `$${i + 1}`).join(', ')}) RETURNING *`,
        values,
      );
      this.notifySite();
      return this.toJson(row);
    } catch (err) {
      throw this.duplicate(err);
    }
  }

  async update(id: string, dto: UpdateWorkDto) {
    const existing = await this.findRow(id);
    const before = this.fileIds(existing);

    if (dto.slug === '') dto.slug = slugify(dto.title ?? existing.title);
    const data = this.clean({ ...dto, ...this.images(dto) });
    const fields = Object.keys(data) as Field[];

    let row = existing;
    if (fields.length) {
      const sets = fields.map((f, i) => `${COLUMNS[f]} = $${i + 2}`);
      try {
        [row] = await this.db.query<WorkRow>(
          `UPDATE works SET ${sets.join(', ')}, updated_at = now() WHERE id = $1 RETURNING *`,
          [id, ...fields.map((f) => this.param(f, data[f]))],
        );
      } catch (err) {
        throw this.duplicate(err);
      }
      if (!row) throw new NotFoundException('Project not found');
    }

    // Delete images that were removed or replaced.
    const after = new Set(this.fileIds(row));
    await this.uploads.remove(before.filter((f) => !after.has(f)));
    this.notifySite();
    return this.toJson(row);
  }

  async remove(id: string) {
    if (!isUuid(id)) throw new NotFoundException('Project not found');
    const [row] = await this.db.query<WorkRow>('DELETE FROM works WHERE id = $1 RETURNING *', [id]);
    if (!row) throw new NotFoundException('Project not found');
    await this.uploads.remove(this.fileIds(row));
    this.notifySite();
    return { ok: true };
  }

  // Adds the placeholder projects when the table is empty (used by `npm run seed`).
  async seedIfEmpty() {
    const [{ count }] = await this.db.query<{ count: number }>('SELECT count(*)::int AS count FROM works');
    if (count > 0) return { inserted: 0, existing: count };

    const client = await this.db.pool.connect();
    try {
      await client.query('BEGIN');
      for (const w of PLACEHOLDER_WORKS) {
        await client.query(
          `INSERT INTO works (id, sort_order, category, title, slug, summary, placeholder_art, large_tile, featured)
           VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9)`,
          [randomUUID(), w.order, w.category, w.title, slugify(w.title), w.summary, w.placeholderArt, Boolean(w.largeTile), Boolean(w.featured)],
        );
      }
      await client.query('COMMIT');
    } catch (err) {
      await client.query('ROLLBACK');
      throw err;
    } finally {
      client.release();
    }
    this.notifySite();
    return { inserted: PLACEHOLDER_WORKS.length, existing: 0 };
  }

  // ---------- Helpers ----------

  private async findRow(id: string) {
    if (!isUuid(id)) throw new NotFoundException('Project not found');
    const [row] = await this.db.query<WorkRow>('SELECT * FROM works WHERE id = $1', [id]);
    if (!row) throw new NotFoundException('Project not found');
    return row;
  }

  // Keeps only known, defined fields, trimming text the way the old schema did.
  private clean(input: Record<string, unknown>) {
    const out: Partial<Record<Field, unknown>> = {};
    for (const f of Object.keys(COLUMNS) as Field[]) {
      let v = input[f];
      if (v === undefined) continue;
      if (f === 'title' && typeof v === 'string') v = v.trim();
      if (f === 'slug' && typeof v === 'string') v = v.trim().toLowerCase();
      out[f] = v;
    }
    return out;
  }

  // JSONB columns are sent as JSON text (pg would otherwise turn JS arrays into PostgreSQL arrays).
  private param(field: Field, value: unknown) {
    return JSON_FIELDS.has(field) && value !== null ? JSON.stringify(value) : value;
  }

  private images(dto: { coverImage?: WorkImageDto | null; gallery?: WorkImageDto[] }) {
    const toImg = (i: WorkImageDto): WorkImage => ({ fileId: i.fileId, alt: i.alt?.trim() || '' });
    const out: { coverImage?: WorkImage | null; gallery?: WorkImage[] } = {};
    if (dto.coverImage !== undefined) out.coverImage = dto.coverImage ? toImg(dto.coverImage) : null;
    if (dto.gallery !== undefined) out.gallery = dto.gallery.map(toImg);
    return out;
  }

  private fileIds(row: WorkRow) {
    return [row.cover_image, ...(row.gallery || [])].filter(Boolean).map((i) => String(i!.fileId));
  }

  private duplicate(err: unknown) {
    if ((err as { code?: string })?.code === UNIQUE_VIOLATION) {
      return new ConflictException('Another project already uses this page address (slug). Please change it.');
    }
    return err;
  }

  // Shape sent to the admin panel and the website.
  toJson(row: WorkRow) {
    const base = this.config.get<string>('PUBLIC_URL') || 'http://localhost:4000';
    const img = (i: WorkImage | null | undefined) =>
      i ? { fileId: String(i.fileId), alt: i.alt || '', url: imageUrl(base, String(i.fileId)) } : null;
    return {
      id: row.id,
      title: row.title,
      slug: row.slug,
      category: row.category,
      summary: row.summary,
      body: row.body || '',
      coverImage: img(row.cover_image),
      gallery: (row.gallery || []).map(img),
      client: row.client || '',
      link: row.link || '',
      duration: row.duration || '',
      year: row.year ?? null,
      services: row.services || [],
      featured: row.featured,
      largeTile: row.large_tile,
      order: row.sort_order,
      placeholderArt: row.placeholder_art,
      published: row.published,
      createdAt: row.created_at,
      updatedAt: row.updated_at,
    };
  }

  // Tells the Next.js website to refresh its Works pages straight away (optional).
  private notifySite() {
    const url = this.config.get<string>('SITE_REVALIDATE_URL');
    const secret = this.config.get<string>('REVALIDATE_SECRET');
    if (!url || !secret) return;
    fetch(url, { method: 'POST', headers: { 'x-revalidate-secret': secret }, signal: AbortSignal.timeout(5000) })
      .then((r) => {
        if (!r.ok) this.log.warn(`Website refresh returned ${r.status}`);
      })
      .catch((err) => this.log.warn(`Could not refresh the website: ${err.message}`));
  }
}
