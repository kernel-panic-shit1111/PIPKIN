import crypto from 'node:crypto';
import { getDb } from './db';
import { learnerPreferencesSchema } from '@/lib/validation/schemas';
import {
  DEFAULT_LEARNER_PREFERENCES,
  type ActivityProgressRecord,
  type AvatarKey,
  type CaregiverAccount,
  type CaregiverNote,
  type LearnerPreferences,
  type LearnerProfile,
  type LearningArea,
  type ProgressStatus,
} from '@/types';

interface CaregiverRow {
  id: string;
  email: string;
  password_hash: string;
  created_at: string;
}

interface LearnerRow {
  id: string;
  caregiver_id: string;
  display_name: string;
  avatar_key: string;
  language: string;
  preferences_json: string;
  created_at: string;
  updated_at: string;
}

interface ProgressRow {
  id: string;
  learner_id: string;
  activity_id: string;
  learning_area: string;
  status: string;
  started_at: string;
  last_activity_at: string;
  completed_at: string | null;
}

interface NoteRow {
  id: string;
  learner_id: string;
  caregiver_id: string;
  note_text: string;
  created_at: string;
}

function mapLearnerRow(row: LearnerRow): LearnerProfile {
  let parsedPrefs: LearnerPreferences = DEFAULT_LEARNER_PREFERENCES;
  try {
    const raw = JSON.parse(row.preferences_json);
    const result = learnerPreferencesSchema.safeParse(raw);
    if (result.success) {
      parsedPrefs = result.data;
    }
  } catch {
    parsedPrefs = DEFAULT_LEARNER_PREFERENCES;
  }

  return {
    id: row.id,
    caregiverId: row.caregiver_id,
    displayName: row.display_name,
    avatarKey: row.avatar_key as AvatarKey,
    language: 'en',
    preferences: parsedPrefs,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  };
}

function mapProgressRow(row: ProgressRow): ActivityProgressRecord {
  return {
    id: row.id,
    learnerId: row.learner_id,
    activityId: row.activity_id,
    learningArea: row.learning_area as LearningArea,
    status: row.status as ProgressStatus,
    startedAt: row.started_at,
    lastActivityAt: row.last_activity_at,
    completedAt: row.completed_at,
  };
}

function mapNoteRow(row: NoteRow): CaregiverNote {
  return {
    id: row.id,
    learnerId: row.learner_id,
    caregiverId: row.caregiver_id,
    noteText: row.note_text,
    createdAt: row.created_at,
  };
}

/* ---------- Caregiver Account Operations ---------- */

export function findCaregiverByEmail(email: string): CaregiverRow | null {
  const db = getDb();
  const stmt = db.prepare('SELECT id, email, password_hash, created_at FROM caregivers WHERE email = ?');
  const row = stmt.get(email.toLowerCase().trim()) as CaregiverRow | undefined;
  return row ?? null;
}

export function findCaregiverById(id: string): CaregiverAccount | null {
  const db = getDb();
  const stmt = db.prepare('SELECT id, email, created_at FROM caregivers WHERE id = ?');
  const row = stmt.get(id) as { id: string; email: string; created_at: string } | undefined;
  if (!row) return null;
  return { id: row.id, email: row.email, createdAt: row.created_at };
}

export function createCaregiver(email: string, passwordHash: string): CaregiverAccount {
  const db = getDb();
  const id = crypto.randomUUID();
  const createdAt = new Date().toISOString();
  const normalizedEmail = email.toLowerCase().trim();

  const stmt = db.prepare(
    'INSERT INTO caregivers (id, email, password_hash, created_at) VALUES (?, ?, ?, ?)',
  );
  stmt.run(id, normalizedEmail, passwordHash, createdAt);

  return { id, email: normalizedEmail, createdAt };
}

export function upsertCaregiverFromClerk(clerkUserId: string, email: string): CaregiverAccount {
  const existingById = findCaregiverById(clerkUserId);
  if (existingById) return existingById;

  const db = getDb();
  const createdAt = new Date().toISOString();
  const normalizedEmail = (email || `${clerkUserId}@clerk.user`).toLowerCase().trim();

  // Check if a caregiver already exists with this email; if not, insert keyed by clerkUserId
  const existingByEmail = findCaregiverByEmail(normalizedEmail);
  if (existingByEmail) {
    return {
      id: existingByEmail.id,
      email: existingByEmail.email,
      createdAt: existingByEmail.created_at,
    };
  }

  db.prepare(
    'INSERT INTO caregivers (id, email, password_hash, created_at) VALUES (?, ?, ?, ?)',
  ).run(clerkUserId, normalizedEmail, 'clerk-managed', createdAt);

  return { id: clerkUserId, email: normalizedEmail, createdAt };
}

/* ---------- Session Operations ---------- */

export function createSessionRecord(caregiverId: string, tokenHash: string, expiresAt: string): void {
  const db = getDb();
  const id = crypto.randomUUID();
  const createdAt = new Date().toISOString();
  db.prepare(
    'INSERT INTO sessions (id, caregiver_id, token_hash, expires_at, created_at) VALUES (?, ?, ?, ?, ?)',
  ).run(id, caregiverId, tokenHash, expiresAt, createdAt);
}

export function findCaregiverBySessionHash(tokenHash: string): CaregiverAccount | null {
  const db = getDb();
  const now = new Date().toISOString();
  const row = db
    .prepare(
      `SELECT c.id, c.email, c.created_at
       FROM sessions s
       JOIN caregivers c ON c.id = s.caregiver_id
       WHERE s.token_hash = ? AND s.expires_at > ?`,
    )
    .get(tokenHash, now) as { id: string; email: string; created_at: string } | undefined;

  if (!row) return null;
  return { id: row.id, email: row.email, createdAt: row.created_at };
}

export function deleteSessionByHash(tokenHash: string): void {
  const db = getDb();
  db.prepare('DELETE FROM sessions WHERE token_hash = ?').run(tokenHash);
}

/* ---------- Learner Profile Operations (Strictly Scoped to caregiverId) ---------- */

export function listLearnersForCaregiver(caregiverId: string): LearnerProfile[] {
  const db = getDb();
  const rows = db
    .prepare(
      `SELECT id, caregiver_id, display_name, avatar_key, language, preferences_json, created_at, updated_at
       FROM learner_profiles
       WHERE caregiver_id = ?
       ORDER BY created_at ASC`,
    )
    .all(caregiverId) as unknown as LearnerRow[];

  return rows.map(mapLearnerRow);
}

export function getLearnerForCaregiver(
  caregiverId: string,
  learnerId: string,
): LearnerProfile | null {
  const db = getDb();
  const row = db
    .prepare(
      `SELECT id, caregiver_id, display_name, avatar_key, language, preferences_json, created_at, updated_at
       FROM learner_profiles
       WHERE id = ? AND caregiver_id = ?`,
    )
    .get(learnerId, caregiverId) as LearnerRow | undefined;

  return row ? mapLearnerRow(row) : null;
}

export function createLearnerForCaregiver(
  caregiverId: string,
  input: {
    displayName: string;
    avatarKey: AvatarKey;
    language: 'en';
    preferences?: LearnerPreferences;
  },
): LearnerProfile {
  const db = getDb();
  const id = crypto.randomUUID();
  const now = new Date().toISOString();
  const prefs = learnerPreferencesSchema.parse(input.preferences ?? DEFAULT_LEARNER_PREFERENCES);

  db.prepare(
    `INSERT INTO learner_profiles (id, caregiver_id, display_name, avatar_key, language, preferences_json, created_at, updated_at)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
  ).run(
    id,
    caregiverId,
    input.displayName.trim(),
    input.avatarKey,
    input.language,
    JSON.stringify(prefs),
    now,
    now,
  );

  return {
    id,
    caregiverId,
    displayName: input.displayName.trim(),
    avatarKey: input.avatarKey,
    language: input.language,
    preferences: prefs,
    createdAt: now,
    updatedAt: now,
  };
}

export function updateLearnerForCaregiver(
  caregiverId: string,
  learnerId: string,
  patch: {
    displayName?: string;
    avatarKey?: AvatarKey;
    language?: 'en';
    preferences?: LearnerPreferences;
  },
): LearnerProfile | null {
  const existing = getLearnerForCaregiver(caregiverId, learnerId);
  if (!existing) return null;

  const db = getDb();
  const updatedAt = new Date().toISOString();
  const nextName = patch.displayName ? patch.displayName.trim() : existing.displayName;
  const nextAvatar = patch.avatarKey ?? existing.avatarKey;
  const nextLang = patch.language ?? existing.language;
  const nextPrefs = patch.preferences
    ? learnerPreferencesSchema.parse(patch.preferences)
    : existing.preferences;

  const result = db
    .prepare(
      `UPDATE learner_profiles
       SET display_name = ?, avatar_key = ?, language = ?, preferences_json = ?, updated_at = ?
       WHERE id = ? AND caregiver_id = ?`,
    )
    .run(nextName, nextAvatar, nextLang, JSON.stringify(nextPrefs), updatedAt, learnerId, caregiverId);

  if (result.changes === 0) return null;

  return {
    ...existing,
    displayName: nextName,
    avatarKey: nextAvatar,
    language: nextLang,
    preferences: nextPrefs,
    updatedAt,
  };
}

export function deleteLearnerForCaregiver(caregiverId: string, learnerId: string): boolean {
  const db = getDb();
  const result = db
    .prepare('DELETE FROM learner_profiles WHERE id = ? AND caregiver_id = ?')
    .run(learnerId, caregiverId);
  return result.changes > 0;
}

/* ---------- Activity Progress Operations (Strictly Scoped via Ownership) ---------- */

export function listProgressForLearner(
  caregiverId: string,
  learnerId: string,
): ActivityProgressRecord[] | null {
  const learner = getLearnerForCaregiver(caregiverId, learnerId);
  if (!learner) return null;

  const db = getDb();
  const rows = db
    .prepare(
      `SELECT id, learner_id, activity_id, learning_area, status, started_at, last_activity_at, completed_at
       FROM activity_progress
       WHERE learner_id = ?
       ORDER BY last_activity_at DESC`,
    )
    .all(learnerId) as unknown as ProgressRow[];

  return rows.map(mapProgressRow);
}

export function recordProgressForLearner(
  caregiverId: string,
  learnerId: string,
  input: {
    activityId: string;
    learningArea: LearningArea;
    status: ProgressStatus;
  },
): ActivityProgressRecord | null {
  const learner = getLearnerForCaregiver(caregiverId, learnerId);
  if (!learner) return null;

  const db = getDb();
  const now = new Date().toISOString();

  const existing = db
    .prepare(
      'SELECT id, status, started_at, completed_at FROM activity_progress WHERE learner_id = ? AND activity_id = ?',
    )
    .get(learnerId, input.activityId) as
    | { id: string; status: string; started_at: string; completed_at: string | null }
    | undefined;

  if (existing) {
    const nextCompletedAt =
      input.status === 'completed' ? existing.completed_at ?? now : existing.completed_at;
    // Never downgrade 'completed' back to 'started' silently; keep 'completed' if already completed unless explicitly paused
    const nextStatus =
      existing.status === 'completed' && input.status === 'started' ? 'completed' : input.status;

    db.prepare(
      `UPDATE activity_progress
       SET status = ?, last_activity_at = ?, completed_at = ?
       WHERE id = ?`,
    ).run(nextStatus, now, nextCompletedAt, existing.id);

    return {
      id: existing.id,
      learnerId,
      activityId: input.activityId,
      learningArea: input.learningArea,
      status: nextStatus as ProgressStatus,
      startedAt: existing.started_at,
      lastActivityAt: now,
      completedAt: nextCompletedAt,
    };
  }

  const id = crypto.randomUUID();
  const completedAt = input.status === 'completed' ? now : null;
  db.prepare(
    `INSERT INTO activity_progress (id, learner_id, activity_id, learning_area, status, started_at, last_activity_at, completed_at)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
  ).run(id, learnerId, input.activityId, input.learningArea, input.status, now, now, completedAt);

  return {
    id,
    learnerId,
    activityId: input.activityId,
    learningArea: input.learningArea,
    status: input.status,
    startedAt: now,
    lastActivityAt: now,
    completedAt,
  };
}

/* ---------- Private Caregiver Notes (Strictly Scoped to caregiverId & learnerId) ---------- */

export function listNotesForLearner(
  caregiverId: string,
  learnerId: string,
): CaregiverNote[] | null {
  const learner = getLearnerForCaregiver(caregiverId, learnerId);
  if (!learner) return null;

  const db = getDb();
  const rows = db
    .prepare(
      `SELECT id, learner_id, caregiver_id, note_text, created_at
       FROM caregiver_notes
       WHERE learner_id = ? AND caregiver_id = ?
       ORDER BY created_at DESC`,
    )
    .all(learnerId, caregiverId) as unknown as NoteRow[];

  return rows.map(mapNoteRow);
}

export function createNoteForLearner(
  caregiverId: string,
  learnerId: string,
  noteText: string,
): CaregiverNote | null {
  const learner = getLearnerForCaregiver(caregiverId, learnerId);
  if (!learner) return null;

  const db = getDb();
  const id = crypto.randomUUID();
  const createdAt = new Date().toISOString();

  db.prepare(
    `INSERT INTO caregiver_notes (id, learner_id, caregiver_id, note_text, created_at)
     VALUES (?, ?, ?, ?, ?)`,
  ).run(id, learnerId, caregiverId, noteText.trim(), createdAt);

  return {
    id,
    learnerId,
    caregiverId,
    noteText: noteText.trim(),
    createdAt,
  };
}

export function deleteNoteForLearner(
  caregiverId: string,
  learnerId: string,
  noteId: string,
): boolean {
  const db = getDb();
  const result = db
    .prepare('DELETE FROM caregiver_notes WHERE id = ? AND learner_id = ? AND caregiver_id = ?')
    .run(noteId, learnerId, caregiverId);
  return result.changes > 0;
}
