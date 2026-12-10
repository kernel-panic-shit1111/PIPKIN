import crypto from 'node:crypto';
import { execute, queryAll, queryOne } from './adapter';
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

export async function findCaregiverByEmail(email: string): Promise<CaregiverRow | null> {
  return queryOne<CaregiverRow>(
    'SELECT id, email, password_hash, created_at FROM caregivers WHERE email = $1',
    [email.toLowerCase().trim()],
  );
}

export async function findCaregiverById(id: string): Promise<CaregiverAccount | null> {
  const row = await queryOne<{ id: string; email: string; created_at: string }>(
    'SELECT id, email, created_at FROM caregivers WHERE id = $1',
    [id],
  );
  if (!row) return null;
  return { id: row.id, email: row.email, createdAt: row.created_at };
}

export async function createCaregiver(
  email: string,
  passwordHash: string,
): Promise<CaregiverAccount> {
  const id = crypto.randomUUID();
  const createdAt = new Date().toISOString();
  const normalizedEmail = email.toLowerCase().trim();

  await execute(
    'INSERT INTO caregivers (id, email, password_hash, created_at) VALUES ($1, $2, $3, $4)',
    [id, normalizedEmail, passwordHash, createdAt],
  );

  return { id, email: normalizedEmail, createdAt };
}

export async function upsertCaregiverFromClerk(
  clerkUserId: string,
  email: string,
): Promise<CaregiverAccount> {
  const existingById = await findCaregiverById(clerkUserId);
  if (existingById) return existingById;

  const createdAt = new Date().toISOString();
  const normalizedEmail = (email || `${clerkUserId}@clerk.user`).toLowerCase().trim();

  const existingByEmail = await findCaregiverByEmail(normalizedEmail);
  if (existingByEmail) {
    return {
      id: existingByEmail.id,
      email: existingByEmail.email,
      createdAt: existingByEmail.created_at,
    };
  }

  await execute(
    'INSERT INTO caregivers (id, email, password_hash, created_at) VALUES ($1, $2, $3, $4)',
    [clerkUserId, normalizedEmail, 'clerk-managed', createdAt],
  );

  return { id: clerkUserId, email: normalizedEmail, createdAt };
}

/* ---------- Session Operations ---------- */

export async function createSessionRecord(
  caregiverId: string,
  tokenHash: string,
  expiresAt: string,
): Promise<void> {
  const id = crypto.randomUUID();
  const createdAt = new Date().toISOString();
  await execute(
    'INSERT INTO sessions (id, caregiver_id, token_hash, expires_at, created_at) VALUES ($1, $2, $3, $4, $5)',
    [id, caregiverId, tokenHash, expiresAt, createdAt],
  );
}

export async function findCaregiverBySessionHash(
  tokenHash: string,
): Promise<CaregiverAccount | null> {
  const now = new Date().toISOString();
  const row = await queryOne<{ id: string; email: string; created_at: string }>(
    `SELECT c.id, c.email, c.created_at
     FROM sessions s
     JOIN caregivers c ON c.id = s.caregiver_id
     WHERE s.token_hash = $1 AND s.expires_at > $2`,
    [tokenHash, now],
  );

  if (!row) return null;
  return { id: row.id, email: row.email, createdAt: row.created_at };
}

export async function deleteSessionByHash(tokenHash: string): Promise<void> {
  await execute('DELETE FROM sessions WHERE token_hash = $1', [tokenHash]);
}

/* ---------- Learner Profile Operations (Strictly Scoped to caregiverId) ---------- */

export async function listLearnersForCaregiver(caregiverId: string): Promise<LearnerProfile[]> {
  const rows = await queryAll<LearnerRow>(
    `SELECT id, caregiver_id, display_name, avatar_key, language, preferences_json, created_at, updated_at
     FROM learner_profiles
     WHERE caregiver_id = $1
     ORDER BY created_at ASC`,
    [caregiverId],
  );
  return rows.map(mapLearnerRow);
}

export async function getLearnerForCaregiver(
  caregiverId: string,
  learnerId: string,
): Promise<LearnerProfile | null> {
  const row = await queryOne<LearnerRow>(
    `SELECT id, caregiver_id, display_name, avatar_key, language, preferences_json, created_at, updated_at
     FROM learner_profiles
     WHERE id = $1 AND caregiver_id = $2`,
    [learnerId, caregiverId],
  );
  return row ? mapLearnerRow(row) : null;
}

export async function createLearnerForCaregiver(
  caregiverId: string,
  input: {
    displayName: string;
    avatarKey: AvatarKey;
    language: 'en';
    preferences?: LearnerPreferences;
  },
): Promise<LearnerProfile> {
  const id = crypto.randomUUID();
  const now = new Date().toISOString();
  const prefs = learnerPreferencesSchema.parse(input.preferences ?? DEFAULT_LEARNER_PREFERENCES);

  await execute(
    `INSERT INTO learner_profiles (id, caregiver_id, display_name, avatar_key, language, preferences_json, created_at, updated_at)
     VALUES ($1, $2, $3, $4, $5, $6, $7, $8)`,
    [
      id,
      caregiverId,
      input.displayName.trim(),
      input.avatarKey,
      input.language,
      JSON.stringify(prefs),
      now,
      now,
    ],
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

export async function updateLearnerForCaregiver(
  caregiverId: string,
  learnerId: string,
  patch: {
    displayName?: string;
    avatarKey?: AvatarKey;
    language?: 'en';
    preferences?: LearnerPreferences;
  },
): Promise<LearnerProfile | null> {
  const existing = await getLearnerForCaregiver(caregiverId, learnerId);
  if (!existing) return null;

  const updatedAt = new Date().toISOString();
  const nextName = patch.displayName ? patch.displayName.trim() : existing.displayName;
  const nextAvatar = patch.avatarKey ?? existing.avatarKey;
  const nextLang = patch.language ?? existing.language;
  const nextPrefs = patch.preferences
    ? learnerPreferencesSchema.parse(patch.preferences)
    : existing.preferences;

  const result = await execute(
    `UPDATE learner_profiles
     SET display_name = $1, avatar_key = $2, language = $3, preferences_json = $4, updated_at = $5
     WHERE id = $6 AND caregiver_id = $7`,
    [nextName, nextAvatar, nextLang, JSON.stringify(nextPrefs), updatedAt, learnerId, caregiverId],
  );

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

export async function deleteLearnerForCaregiver(
  caregiverId: string,
  learnerId: string,
): Promise<boolean> {
  const result = await execute(
    'DELETE FROM learner_profiles WHERE id = $1 AND caregiver_id = $2',
    [learnerId, caregiverId],
  );
  return result.changes > 0;
}

/* ---------- Activity Progress Operations (Strictly Scoped via Ownership) ---------- */

export async function listProgressForLearner(
  caregiverId: string,
  learnerId: string,
): Promise<ActivityProgressRecord[] | null> {
  const learner = await getLearnerForCaregiver(caregiverId, learnerId);
  if (!learner) return null;

  const rows = await queryAll<ProgressRow>(
    `SELECT id, learner_id, activity_id, learning_area, status, started_at, last_activity_at, completed_at
     FROM activity_progress
     WHERE learner_id = $1
     ORDER BY last_activity_at DESC`,
    [learnerId],
  );

  return rows.map(mapProgressRow);
}

export async function recordProgressForLearner(
  caregiverId: string,
  learnerId: string,
  input: {
    activityId: string;
    learningArea: LearningArea;
    status: ProgressStatus;
  },
): Promise<ActivityProgressRecord | null> {
  const learner = await getLearnerForCaregiver(caregiverId, learnerId);
  if (!learner) return null;

  const now = new Date().toISOString();

  const existing = await queryOne<{
    id: string;
    status: string;
    started_at: string;
    completed_at: string | null;
  }>(
    'SELECT id, status, started_at, completed_at FROM activity_progress WHERE learner_id = $1 AND activity_id = $2',
    [learnerId, input.activityId],
  );

  if (existing) {
    const nextCompletedAt =
      input.status === 'completed' ? existing.completed_at ?? now : existing.completed_at;
    const nextStatus =
      existing.status === 'completed' && input.status === 'started' ? 'completed' : input.status;

    await execute(
      `UPDATE activity_progress
       SET status = $1, last_activity_at = $2, completed_at = $3
       WHERE id = $4`,
      [nextStatus, now, nextCompletedAt, existing.id],
    );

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
  await execute(
    `INSERT INTO activity_progress (id, learner_id, activity_id, learning_area, status, started_at, last_activity_at, completed_at)
     VALUES ($1, $2, $3, $4, $5, $6, $7, $8)`,
    [id, learnerId, input.activityId, input.learningArea, input.status, now, now, completedAt],
  );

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

export async function listNotesForLearner(
  caregiverId: string,
  learnerId: string,
): Promise<CaregiverNote[] | null> {
  const learner = await getLearnerForCaregiver(caregiverId, learnerId);
  if (!learner) return null;

  const rows = await queryAll<NoteRow>(
    `SELECT id, learner_id, caregiver_id, note_text, created_at
     FROM caregiver_notes
     WHERE learner_id = $1 AND caregiver_id = $2
     ORDER BY created_at DESC`,
    [learnerId, caregiverId],
  );

  return rows.map(mapNoteRow);
}

export async function createNoteForLearner(
  caregiverId: string,
  learnerId: string,
  noteText: string,
): Promise<CaregiverNote | null> {
  const learner = await getLearnerForCaregiver(caregiverId, learnerId);
  if (!learner) return null;

  const id = crypto.randomUUID();
  const createdAt = new Date().toISOString();

  await execute(
    `INSERT INTO caregiver_notes (id, learner_id, caregiver_id, note_text, created_at)
     VALUES ($1, $2, $3, $4, $5)`,
    [id, learnerId, caregiverId, noteText.trim(), createdAt],
  );

  return {
    id,
    learnerId,
    caregiverId,
    noteText: noteText.trim(),
    createdAt,
  };
}

export async function deleteNoteForLearner(
  caregiverId: string,
  learnerId: string,
  noteId: string,
): Promise<boolean> {
  const result = await execute(
    'DELETE FROM caregiver_notes WHERE id = $1 AND learner_id = $2 AND caregiver_id = $3',
    [noteId, learnerId, caregiverId],
  );
  return result.changes > 0;
}
