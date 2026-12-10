import crypto from 'node:crypto';
import { cookies } from 'next/headers';
import { auth, currentUser } from '@clerk/nextjs/server';
import {
  createSessionRecord,
  deleteSessionByHash,
  findCaregiverById,
  findCaregiverBySessionHash,
  getLearnerForCaregiver,
  listLearnersForCaregiver,
  upsertCaregiverFromClerk,
} from '@/lib/database/repositories';
import { isClerkConfigured } from '@/lib/auth/clerk-config';
import type { CaregiverAccount, LearnerProfile } from '@/types';

export const SESSION_COOKIE_NAME = 'pipkin_session';
export const ACTIVE_LEARNER_COOKIE_NAME = 'pipkin_learner';
const SESSION_DAYS = 14;

export function hashPassword(password: string): string {
  const salt = crypto.randomBytes(16).toString('hex');
  const derived = crypto.scryptSync(password, salt, 64).toString('hex');
  return `${salt}:${derived}`;
}

export function verifyPassword(password: string, storedHash: string): boolean {
  const parts = storedHash.split(':');
  if (parts.length !== 2) return false;
  const [salt, keyHex] = parts;
  const derived = crypto.scryptSync(password, salt, 64);
  const keyBuf = Buffer.from(keyHex, 'hex');
  if (derived.length !== keyBuf.length) return false;
  return crypto.timingSafeEqual(derived, keyBuf);
}

export function hashSessionToken(token: string): string {
  const secret = process.env.PIPKIN_SESSION_SECRET || 'pipkin-local-dev-secret-change-me';
  return crypto.createHmac('sha256', secret).update(token).digest('hex');
}

export async function issueSessionCookie(caregiverId: string): Promise<void> {
  const rawToken = crypto.randomBytes(32).toString('hex');
  const tokenHash = hashSessionToken(rawToken);
  const expiresAt = new Date(Date.now() + SESSION_DAYS * 24 * 60 * 60 * 1000);

  await createSessionRecord(caregiverId, tokenHash, expiresAt.toISOString());

  const cookieStore = await cookies();
  cookieStore.set(SESSION_COOKIE_NAME, rawToken, {
    httpOnly: true,
    sameSite: 'lax',
    secure: process.env.NODE_ENV === 'production',
    path: '/',
    expires: expiresAt,
  });
}

export async function clearSessionCookie(): Promise<void> {
  const cookieStore = await cookies();
  const rawToken = cookieStore.get(SESSION_COOKIE_NAME)?.value;
  if (rawToken) {
    await deleteSessionByHash(hashSessionToken(rawToken));
  }
  cookieStore.delete(SESSION_COOKIE_NAME);
  cookieStore.delete(ACTIVE_LEARNER_COOKIE_NAME);
}

export async function getCurrentCaregiver(): Promise<CaregiverAccount | null> {
  if (isClerkConfigured()) {
    try {
      const { userId } = await auth();
      if (!userId) return null;

      const existing = await findCaregiverById(userId);
      if (existing) return existing;

      const user = await currentUser();
      const email =
        user?.primaryEmailAddress?.emailAddress ??
        user?.emailAddresses?.[0]?.emailAddress ??
        `${userId}@clerk.user`;
      return await upsertCaregiverFromClerk(userId, email);
    } catch {
      return null;
    }
  }

  const cookieStore = await cookies();
  const rawToken = cookieStore.get(SESSION_COOKIE_NAME)?.value;
  if (!rawToken) return null;
  return await findCaregiverBySessionHash(hashSessionToken(rawToken));
}

export async function setActiveLearnerCookie(learnerId: string): Promise<void> {
  const cookieStore = await cookies();
  cookieStore.set(ACTIVE_LEARNER_COOKIE_NAME, learnerId, {
    httpOnly: true,
    sameSite: 'lax',
    secure: process.env.NODE_ENV === 'production',
    path: '/',
    maxAge: SESSION_DAYS * 24 * 60 * 60,
  });
}

export async function getActiveLearnerForCurrentCaregiver(): Promise<{
  caregiver: CaregiverAccount | null;
  learner: LearnerProfile | null;
}> {
  const caregiver = await getCurrentCaregiver();
  if (!caregiver) return { caregiver: null, learner: null };

  const cookieStore = await cookies();
  const activeId = cookieStore.get(ACTIVE_LEARNER_COOKIE_NAME)?.value;
  if (activeId) {
    const matched = await getLearnerForCaregiver(caregiver.id, activeId);
    if (matched) return { caregiver, learner: matched };
  }

  const all = await listLearnersForCaregiver(caregiver.id);
  return { caregiver, learner: all[0] ?? null };
}
