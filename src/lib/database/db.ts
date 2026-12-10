import fs from 'node:fs';
import path from 'node:path';
import { DatabaseSync } from 'node:sqlite';

let dbInstance: DatabaseSync | null = null;
let currentDbPath: string | null = null;

function resolveDbPath(): string {
  if (process.env.PIPKIN_DB_PATH) {
    return process.env.PIPKIN_DB_PATH;
  }
  return path.join(process.cwd(), 'data', 'pipkin.sqlite');
}

export function getDb(): DatabaseSync {
  const targetPath = resolveDbPath();
  if (dbInstance && currentDbPath === targetPath) {
    return dbInstance;
  }

  if (targetPath !== ':memory:') {
    const dir = path.dirname(targetPath);
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }
  }

  const db = new DatabaseSync(targetPath);
  db.exec('PRAGMA foreign_keys = ON;');
  if (targetPath !== ':memory:') {
    db.exec('PRAGMA journal_mode = WAL;');
  }

  runMigrations(db);

  dbInstance = db;
  currentDbPath = targetPath;
  return db;
}

export function resetDbForTests(): void {
  if (dbInstance) {
    try {
      dbInstance.close();
    } catch {
      // ignore
    }
  }
  dbInstance = null;
  currentDbPath = null;
}

function runMigrations(db: DatabaseSync): void {
  db.exec(`
    CREATE TABLE IF NOT EXISTS caregivers (
      id TEXT PRIMARY KEY,
      email TEXT NOT NULL UNIQUE,
      password_hash TEXT NOT NULL,
      created_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS sessions (
      id TEXT PRIMARY KEY,
      caregiver_id TEXT NOT NULL,
      token_hash TEXT NOT NULL UNIQUE,
      expires_at TEXT NOT NULL,
      created_at TEXT NOT NULL,
      FOREIGN KEY (caregiver_id) REFERENCES caregivers(id) ON DELETE CASCADE
    );

    CREATE TABLE IF NOT EXISTS learner_profiles (
      id TEXT PRIMARY KEY,
      caregiver_id TEXT NOT NULL,
      display_name TEXT NOT NULL,
      avatar_key TEXT NOT NULL DEFAULT 'sprout',
      language TEXT NOT NULL DEFAULT 'en',
      preferences_json TEXT NOT NULL,
      created_at TEXT NOT NULL,
      updated_at TEXT NOT NULL,
      FOREIGN KEY (caregiver_id) REFERENCES caregivers(id) ON DELETE CASCADE
    );

    CREATE TABLE IF NOT EXISTS activity_progress (
      id TEXT PRIMARY KEY,
      learner_id TEXT NOT NULL,
      activity_id TEXT NOT NULL,
      learning_area TEXT NOT NULL,
      status TEXT NOT NULL,
      started_at TEXT NOT NULL,
      last_activity_at TEXT NOT NULL,
      completed_at TEXT,
      UNIQUE(learner_id, activity_id),
      FOREIGN KEY (learner_id) REFERENCES learner_profiles(id) ON DELETE CASCADE
    );

    CREATE TABLE IF NOT EXISTS caregiver_notes (
      id TEXT PRIMARY KEY,
      learner_id TEXT NOT NULL,
      caregiver_id TEXT NOT NULL,
      note_text TEXT NOT NULL,
      created_at TEXT NOT NULL,
      FOREIGN KEY (learner_id) REFERENCES learner_profiles(id) ON DELETE CASCADE,
      FOREIGN KEY (caregiver_id) REFERENCES caregivers(id) ON DELETE CASCADE
    );

    CREATE INDEX IF NOT EXISTS idx_sessions_token ON sessions(token_hash);
    CREATE INDEX IF NOT EXISTS idx_learners_caregiver ON learner_profiles(caregiver_id);
    CREATE INDEX IF NOT EXISTS idx_progress_learner ON activity_progress(learner_id);
    CREATE INDEX IF NOT EXISTS idx_notes_learner ON caregiver_notes(learner_id);
  `);
}
