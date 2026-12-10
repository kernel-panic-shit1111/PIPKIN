import { NextResponse } from 'next/server';
import { getCurrentCaregiver, setActiveLearnerCookie } from '@/lib/auth/session';
import { getLearnerForCaregiver } from '@/lib/database/repositories';

interface RouteContext {
  params: Promise<{ id: string }>;
}

export async function POST(_request: Request, context: RouteContext) {
  const caregiver = await getCurrentCaregiver();
  if (!caregiver) {
    return NextResponse.json({ error: 'Please sign in as a caregiver.' }, { status: 401 });
  }

  const { id } = await context.params;
  const learner = await getLearnerForCaregiver(caregiver.id, id);
  if (!learner) {
    return NextResponse.json({ error: 'Learner profile not found.' }, { status: 404 });
  }

  await setActiveLearnerCookie(learner.id);
  return NextResponse.json({ activeLearner: learner });
}
