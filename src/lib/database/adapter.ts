import { Pool } from 'pg';
import { getDb, resetDbForTests as resetSqliteForTests } from './db';

export type SqlParam = string | number | null;

let pgPool: Pool | null = null;
let pgMigrated = false;
let pgMigratePromise: Promise<void> | null = null;

export function isPostgresConfigured(): boolean {
  const url = process.env.DATABASE_URL?.trim() ?? '';
  return (
    (url.startsWith('postgres://') || url.startsWith('postgresql://')) &&
    !url.includes('user:password@host')
  );
}

function getPgPool(): Pool {
  if (pgPool) return pgPool;
  const connectionString = process.env.DATABASE_URL!.trim();
  const isLocal =
    connectionString.includes('localhost') || connectionString.includes('127.0.0.1');

  pgPool = new Pool({
    connectionString,
    max: 5,
    idleTimeoutMillis: 30_000,
    connectionTimeoutMillis: 10_000,
    ssl: isLocal ? undefined : { rejectUnauthorized: false },
  });
  return pgPool;
}

async function ensurePgMigrations(): Promise<void> {
  if (pgMigrated) return;
  if (!pgMigratePromise) {
    pgMigratePromise = (async () => {
      const pool = getPgPool();
      await pool.query(`
        CREATE TABLE IF NOT EXISTS caregivers (
          id TEXT PRIMARY KEY,
          email TEXT NOT NULL UNIQUE,
          password_hash TEXT NOT NULL,
          created_at TEXT NOT NULL
        );

        CREATE TABLE IF NOT EXISTS sessions (
          id TEXT PRIMARY KEY,
          caregiver_id TEXT NOT NULL REFERENCES caregivers(id) ON DELETE CASCADE,
          token_hash TEXT NOT NULL UNIQUE,
          expires_at TEXT NOT NULL,
          created_at TEXT NOT NULL
        );

        CREATE TABLE IF NOT EXISTS learner_profiles (
          id TEXT PRIMARY KEY,
          caregiver_id TEXT NOT NULL REFERENCES caregivers(id) ON DELETE CASCADE,
          display_name TEXT NOT NULL,
          avatar_key TEXT NOT NULL DEFAULT 'sprout',
          language TEXT NOT NULL DEFAULT 'en',
          preferences_json TEXT NOT NULL,
          created_at TEXT NOT NULL,
          updated_at TEXT NOT NULL
        );

        CREATE TABLE IF NOT EXISTS activity_progress (
          id TEXT PRIMARY KEY,
          learner_id TEXT NOT NULL REFERENCES learner_profiles(id) ON DELETE CASCADE,
          activity_id TEXT NOT NULL,
          learning_area TEXT NOT NULL,
          status TEXT NOT NULL,
          started_at TEXT NOT NULL,
          last_activity_at TEXT NOT NULL,
          completed_at TEXT,
          UNIQUE(learner_id, activity_id)
        );

        CREATE TABLE IF NOT EXISTS caregiver_notes (
          id TEXT PRIMARY KEY,
          learner_id TEXT NOT NULL REFERENCES learner_profiles(id) ON DELETE CASCADE,
          caregiver_id TEXT NOT NULL REFERENCES caregivers(id) ON DELETE CASCADE,
          note_text TEXT NOT NULL,
          created_at TEXT NOT NULL
        );

        CREATE INDEX IF NOT EXISTS idx_sessions_token ON sessions(token_hash);
        CREATE INDEX IF NOT EXISTS idx_learners_caregiver ON learner_profiles(caregiver_id);
        CREATE INDEX IF NOT EXISTS idx_progress_learner ON activity_progress(learner_id);
        CREATE INDEX IF NOT EXISTS idx_notes_learner ON caregiver_notes(learner_id);
      `);
      pgMigrated = true;
    })().catch((err) => {
      pgMigratePromise = null;
      throw err;
    });
  }
  await pgMigratePromise;
}

export function toSqlitePlaceholders(sql: string): string {
  return sql.replace(/\$\d+/g, '?');
}

export async function queryOne<T>(sql: string, params: SqlParam[] = []): Promise<T | null> {
  if (isPostgresConfigured()) {
    await ensurePgMigrations();
    const res = await getPgPool().query(sql, params);
    return (res.rows[0] as T | undefined) ?? null;
  }

  const db = getDb();
  const row = db.prepare(toSqlitePlaceholders(sql)).get(...params) as T | undefined;
  return row ?? null;
}

export async function queryAll<T>(sql: string, params: SqlParam[] = []): Promise<T[]> {
  if (isPostgresConfigured()) {
    await ensurePgMigrations();
    const res = await getPgPool().query(sql, params);
    return res.rows as T[];
  }

  const db = getDb();
  return db.prepare(toSqlitePlaceholders(sql)).all(...params) as unknown as T[];
}

export async function execute(sql: string, params: SqlParam[] = []): Promise<{ changes: number }> {
  if (isPostgresConfigured()) {
    await ensurePgMigrations();
    const res = await getPgPool().query(sql, params);
    return { changes: res.rowCount ?? 0 };
  }

  const db = getDb();
  const result = db.prepare(toSqlitePlaceholders(sql)).run(...params);
  return { changes: Number(result.changes ?? 0) };
}

export function resetAdapterForTests(): void {
  resetSqliteForTests();
  if (pgPool) {
    void pgPool.end().catch(() => {});
  }
  pgPool = null;
  pgMigrated = false;
  pgMigratePromise = null;
}
