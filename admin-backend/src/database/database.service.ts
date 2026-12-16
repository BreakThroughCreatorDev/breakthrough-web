import { Injectable, Logger, OnModuleDestroy, OnModuleInit } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { Pool, QueryResultRow } from 'pg';

// Tables are created on startup if they don't exist yet, so a fresh PostgreSQL
// database needs no manual setup. Images live in the database too (bytea),
// so everything is in one place.
const SCHEMA = `
CREATE TABLE IF NOT EXISTS images (
  id            UUID PRIMARY KEY,
  filename      TEXT NOT NULL DEFAULT '',
  content_type  TEXT NOT NULL,
  size          INTEGER NOT NULL,
  data          BYTEA NOT NULL,
  created_at    TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS works (
  id               UUID PRIMARY KEY,
  title            VARCHAR(90) NOT NULL,
  slug             TEXT NOT NULL UNIQUE,
  category         TEXT NOT NULL,
  summary          VARCHAR(200) NOT NULL,
  body             TEXT NOT NULL DEFAULT '',
  cover_image      JSONB,
  gallery          JSONB NOT NULL DEFAULT '[]',
  client           TEXT NOT NULL DEFAULT '',
  link             TEXT NOT NULL DEFAULT '',
  duration         TEXT NOT NULL DEFAULT '',
  year             INTEGER,
  services         TEXT[] NOT NULL DEFAULT '{}',
  featured         BOOLEAN NOT NULL DEFAULT false,
  large_tile       BOOLEAN NOT NULL DEFAULT false,
  sort_order       INTEGER NOT NULL DEFAULT 100,
  placeholder_art  TEXT NOT NULL DEFAULT 'rings',
  published        BOOLEAN NOT NULL DEFAULT true,
  created_at       TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at       TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- Columns added after the first release (for databases created before them).
ALTER TABLE works ADD COLUMN IF NOT EXISTS link TEXT NOT NULL DEFAULT '';
ALTER TABLE works ADD COLUMN IF NOT EXISTS duration TEXT NOT NULL DEFAULT '';

CREATE INDEX IF NOT EXISTS works_listing_idx ON works (published, sort_order, created_at DESC);
`;

@Injectable()
export class DatabaseService implements OnModuleInit, OnModuleDestroy {
  private readonly log = new Logger(DatabaseService.name);
  readonly pool: Pool;

  constructor(config: ConfigService) {
    this.pool = new Pool({ connectionString: config.getOrThrow<string>('DATABASE_URL'), max: 10, connectionTimeoutMillis: 10000 });
    this.pool.on('error', (err) => this.log.error(`Idle client error: ${err.message}`));
  }

  async onModuleInit() {
    await this.pool.query(SCHEMA);
  }

  async onModuleDestroy() {
    await this.pool.end();
  }

  async query<T extends QueryResultRow = QueryResultRow>(sql: string, params: unknown[] = []) {
    return (await this.pool.query<T>(sql, params)).rows;
  }
}

// PostgreSQL error code for a unique constraint violation.
export const UNIQUE_VIOLATION = '23505';

const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
export const isUuid = (id: string) => UUID_RE.test(id);
