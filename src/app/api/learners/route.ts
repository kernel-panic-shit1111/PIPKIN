import { NextResponse } from 'next/server';
import { getCurrentCaregiver, setActiveLearnerCookie } from '@/lib/auth/session';
import { createLearnerForCaregiver, listLearnersForCaregiver } from '@/lib/database/repositories';
import { createLearnerSchema } from '@/lib/validation/schemas';

export async function GET() {
  const caregiver = await getCurrentCaregiver();
  if (!caregiver) {
    return NextResponse.json({ error: 'Please sign in as a caregiver.' }, { status: 401 });
  }
  const learners = await listLearnersForCaregiver(caregiver.id);
  return NextResponse.json({ learners });
}

export async function POST(request: Request) {
  const caregiver = await getCurrentCaregiver();
  if (!caregiver) {
    return NextResponse.json({ error: 'Please sign in as a caregiver.' }, { status: 401 });
  }

  const body = await request.json().catch(() => null);
  const parsed = createLearnerSchema.safeParse(body);
  if (!parsed.success) {
    const firstIssue = parsed.error.issues[0]?.message ?? 'Please check the learner details.';
    return NextResponse.json({ error: firstIssue }, { status: 400 });
  }

  const learner = await createLearnerForCaregiver(caregiver.id, parsed.data);
  await setActiveLearnerCookie(learner.id);
  return NextResponse.json({ learner }, { status: 201 });
}
