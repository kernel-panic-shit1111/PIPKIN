import { NextResponse } from 'next/server';
import { getActiveLearnerForCurrentCaregiver } from '@/lib/auth/session';
import { listLearnersForCaregiver } from '@/lib/database/repositories';

export async function GET() {
  const { caregiver, learner } = await getActiveLearnerForCurrentCaregiver();
  if (!caregiver) {
    return NextResponse.json({ caregiver: null, learners: [], activeLearner: null });
  }
  const learners = await listLearnersForCaregiver(caregiver.id);
  return NextResponse.json({ caregiver, learners, activeLearner: learner });
}
