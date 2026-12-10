import { NextResponse } from 'next/server';
import { getCurrentCaregiver } from '@/lib/auth/session';
import {
  deleteLearnerForCaregiver,
  getLearnerForCaregiver,
  updateLearnerForCaregiver,
} from '@/lib/database/repositories';
import { updateLearnerSchema } from '@/lib/validation/schemas';

interface RouteContext {
  params: Promise<{ id: string }>;
}

export async function GET(_request: Request, context: RouteContext) {
  const caregiver = await getCurrentCaregiver();
  if (!caregiver) {
    return NextResponse.json({ error: 'Please sign in as a caregiver.' }, { status: 401 });
  }

  const { id } = await context.params;
  const learner = await getLearnerForCaregiver(caregiver.id, id);
  if (!learner) {
    return NextResponse.json({ error: 'Learner profile not found.' }, { status: 404 });
  }

  return NextResponse.json({ learner });
}

export async function PATCH(request: Request, context: RouteContext) {
  const caregiver = await getCurrentCaregiver();
  if (!caregiver) {
    return NextResponse.json({ error: 'Please sign in as a caregiver.' }, { status: 401 });
  }

  const { id } = await context.params;
  const body = await request.json().catch(() => null);
  const parsed = updateLearnerSchema.safeParse(body);
  if (!parsed.success) {
    const firstIssue = parsed.error.issues[0]?.message ?? 'Please check your changes.';
    return NextResponse.json({ error: firstIssue }, { status: 400 });
  }

  const updated = await updateLearnerForCaregiver(caregiver.id, id, parsed.data);
  if (!updated) {
    return NextResponse.json({ error: 'Learner profile not found.' }, { status: 404 });
  }

  return NextResponse.json({ learner: updated });
}

export async function DELETE(_request: Request, context: RouteContext) {
  const caregiver = await getCurrentCaregiver();
  if (!caregiver) {
    return NextResponse.json({ error: 'Please sign in as a caregiver.' }, { status: 401 });
  }

  const { id } = await context.params;
  const deleted = await deleteLearnerForCaregiver(caregiver.id, id);
  if (!deleted) {
    return NextResponse.json({ error: 'Learner profile not found.' }, { status: 404 });
  }

  return NextResponse.json({ deleted: true });
}
