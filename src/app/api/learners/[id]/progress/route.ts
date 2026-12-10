import { NextResponse } from 'next/server';
import { getCurrentCaregiver } from '@/lib/auth/session';
import { listProgressForLearner, recordProgressForLearner } from '@/lib/database/repositories';
import { recordProgressSchema } from '@/lib/validation/schemas';

interface RouteContext {
  params: Promise<{ id: string }>;
}

export async function GET(_request: Request, context: RouteContext) {
  const caregiver = await getCurrentCaregiver();
  if (!caregiver) {
    return NextResponse.json({ error: 'Please sign in as a caregiver.' }, { status: 401 });
  }

  const { id } = await context.params;
  const progress = await listProgressForLearner(caregiver.id, id);
  if (!progress) {
    return NextResponse.json({ error: 'Learner profile not found.' }, { status: 404 });
  }

  return NextResponse.json({ progress });
}

export async function POST(request: Request, context: RouteContext) {
  const caregiver = await getCurrentCaregiver();
  if (!caregiver) {
    return NextResponse.json({ error: 'Please sign in as a caregiver.' }, { status: 401 });
  }

  const { id } = await context.params;
  const body = await request.json().catch(() => null);
  const parsed = recordProgressSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: 'Invalid activity progress update.' }, { status: 400 });
  }

  const record = await recordProgressForLearner(caregiver.id, id, parsed.data);
  if (!record) {
    return NextResponse.json({ error: 'Learner profile not found.' }, { status: 404 });
  }

  return NextResponse.json({ record });
}
