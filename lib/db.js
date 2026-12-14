import { Pool } from 'pg';

// Server-only PostgreSQL helper. Settings come from .env.local (or Vercel env vars):
//   DATABASE_URL  connection string, e.g. postgres://user:pass@host:5432/breakthrough?sslmode=require
//   DB_MOCK       "true" = don't connect; just log what would be saved

const env = (k, fallback = '') => process.env[k] ?? fallback;
const isMock = () => env('DB_MOCK', 'true') === 'true';

// Reuse one small pool across requests (and across hot reloads in dev),
// which matters on serverless hosts like Vercel.
const g = globalThis;
export function getPool() {
  const connectionString = env('DATABASE_URL');
  if (!connectionString) throw new Error('DATABASE_URL is not set');
  if (!g._pgPool) {
    g._pgPool = new Pool({ connectionString, max: 3, connectionTimeoutMillis: 5000, idleTimeoutMillis: 10000 });
    g._pgPool.on('error', (err) => console.error('[db] idle client error:', err.message));
  }
  return g._pgPool;
}

// Creates the enquiries table the first time it's needed in each server instance.
let ready;
function ensureSchema(pool) {
  ready ??= pool
    .query(
      `CREATE TABLE IF NOT EXISTS enquiries (
        id          BIGSERIAL PRIMARY KEY,
        name        TEXT NOT NULL,
        email       TEXT NOT NULL,
        phone       TEXT NOT NULL DEFAULT '',
        company     TEXT NOT NULL DEFAULT '',
        interests   TEXT[] NOT NULL DEFAULT '{}',
        message     TEXT NOT NULL,
        source      TEXT NOT NULL DEFAULT '',
        status      TEXT NOT NULL DEFAULT 'new',
        created_at  TIMESTAMPTZ NOT NULL DEFAULT now()
      )`
    )
    .catch((err) => {
      ready = undefined; // allow a retry on the next request
      throw err;
    });
  return ready;
}

// Stores one contact-form enquiry in the "enquiries" table.
export async function saveEnquiry(enquiry) {
  if (isMock()) {
    console.log('[db:mock] Enquiry not stored (DB_MOCK=true):', { name: enquiry.name, email: enquiry.email, createdAt: new Date() });
    return { stored: false };
  }

  const pool = getPool();
  await ensureSchema(pool);
  const { rows } = await pool.query(
    `INSERT INTO enquiries (name, email, phone, company, interests, message, source)
     VALUES ($1, $2, $3, $4, $5, $6, $7) RETURNING id`,
    [enquiry.name, enquiry.email, enquiry.phone || '', enquiry.company || '', enquiry.interests || [], enquiry.message, enquiry.source || '']
  );
  return { stored: true, id: String(rows[0].id) };
}
