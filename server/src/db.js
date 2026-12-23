import { mkdir } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';

const schema = `
  CREATE TABLE IF NOT EXISTS franchise_enquiries (
    id                 INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    organization_type  TEXT NOT NULL,
    center_name        TEXT NOT NULL,
    director_name      TEXT NOT NULL,
    mobile_no          TEXT NOT NULL,
    phone_no           TEXT,
    email_id           TEXT NOT NULL,
    space_sq_ft        INTEGER NOT NULL,
    center_address     TEXT NOT NULL,
    state              TEXT NOT NULL,
    district           TEXT NOT NULL,
    tehsil             TEXT,
    pincode            TEXT NOT NULL,
    current_students   INTEGER,
    establishment_year INTEGER,
    status             TEXT NOT NULL DEFAULT 'new',
    created_at         TIMESTAMPTZ NOT NULL DEFAULT now()
  );

  CREATE TABLE IF NOT EXISTS student_enquiries (
    id           INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    student_name TEXT NOT NULL,
    mobile_no    TEXT NOT NULL,
    email_id     TEXT,
    course       TEXT,
    state        TEXT NOT NULL,
    district     TEXT NOT NULL,
    city         TEXT,
    address      TEXT,
    message      TEXT,
    status       TEXT NOT NULL DEFAULT 'new',
    created_at   TIMESTAMPTZ NOT NULL DEFAULT now()
  );
`;

// DATABASE_URL set: a real PostgreSQL server (use this on the live site).
// Not set: PGlite, a small PostgreSQL that keeps its data in server/data. No installation needed.
export async function openDatabase({ url = process.env.DATABASE_URL, dataDir } = {}) {
  let db;
  if (url) {
    const { default: pg } = await import('pg');
    const pool = new pg.Pool({ connectionString: url });
    pool.on('error', (error) => console.error('Database connection error:', error.message));
    db = { query: (sql, params) => pool.query(sql, params), close: () => pool.end() };
  } else {
    const { PGlite } = await import('@electric-sql/pglite');
    if (!dataDir) {
      dataDir = fileURLToPath(new URL('../data', import.meta.url));
      await mkdir(dataDir, { recursive: true });
    }
    const lite = await PGlite.create(dataDir);
    db = { query: (sql, params) => lite.query(sql, params), close: () => lite.close() };
  }
  for (const statement of schema.split(';').filter((part) => part.trim())) await db.query(statement);
  return db;
}
