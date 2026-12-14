import { BadRequestException, Injectable, Logger, NotFoundException } from '@nestjs/common';
import { randomUUID } from 'crypto';
import { Readable } from 'stream';
import { ALLOWED_IMAGE_TYPES } from '../common/constants';
import { DatabaseService, isUuid } from '../database/database.service';

// Stores images in the PostgreSQL "images" table, so everything lives in one database.
@Injectable()
export class UploadsService {
  private readonly log = new Logger(UploadsService.name);

  constructor(private readonly db: DatabaseService) {}

  static isValidId(id: string) {
    return isUuid(id);
  }

  async save(file: Express.Multer.File): Promise<string> {
    if (!file) throw new BadRequestException('No file uploaded');
    if (!ALLOWED_IMAGE_TYPES.includes(file.mimetype)) {
      throw new BadRequestException('Only JPG, PNG, WebP, AVIF or GIF images are allowed');
    }
    const id = randomUUID();
    await this.db.query('INSERT INTO images (id, filename, content_type, size, data) VALUES ($1, $2, $3, $4, $5)', [
      id,
      file.originalname,
      file.mimetype,
      file.size,
      file.buffer,
    ]);
    return id;
  }

  async open(id: string) {
    if (!UploadsService.isValidId(id)) throw new NotFoundException();
    const [file] = await this.db.query<{ content_type: string; data: Buffer }>(
      'SELECT content_type, data FROM images WHERE id = $1',
      [id],
    );
    if (!file) throw new NotFoundException();
    return {
      stream: Readable.from([file.data]),
      contentType: file.content_type || 'application/octet-stream',
      length: file.data.length,
    };
  }

  async remove(ids: string[]) {
    const valid = ids.filter((id) => UploadsService.isValidId(id));
    if (!valid.length) return;
    try {
      await this.db.query('DELETE FROM images WHERE id = ANY($1::uuid[])', [valid]);
    } catch (err) {
      this.log.warn(`Could not delete images ${valid.join(', ')}: ${(err as Error).message}`);
    }
  }
}
