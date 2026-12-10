import crypto from 'node:crypto';
import { NextResponse } from 'next/server';
import {
  createCaregiver,
  findCaregiverByEmail,
  listLearnersForCaregiver,
} from '@/lib/database/repositories';
import { hashPassword, issueSessionCookie, setActiveLearnerCookie } from '@/lib/auth/session';

const DEMO_EMAIL = 'preview@pipkin.local';

export async function POST() {
  try {
    let caregiver = await findCaregiverByEmail(DEMO_EMAIL);
    if (!caregiver) {
      const randomPassword = crypto.randomBytes(24).toString('hex');
      const created = await createCaregiver(DEMO_EMAIL, hashPassword(randomPassword));
      caregiver = {
        id: created.id,
        email: created.email,
        password_hash: '',
        created_at: created.createdAt,
      };
    }

    const learners = await listLearnersForCaregiver(caregiver.id);

    await issueSessionCookie(caregiver.id);
    if (learners[0]) {
      await setActiveLearnerCookie(learners[0].id);
    }

    return NextResponse.json({
      caregiver: { id: caregiver.id, email: caregiver.email, createdAt: caregiver.created_at },
      hasLearners: learners.length > 0,
      activeLearner: learners[0] ?? null,
      isPreviewAccount: true,
    });
  } catch {
    return NextResponse.json(
      { error: 'Could not open the local preview account. Please try again.' },
      { status: 500 },
    );
  }
}
