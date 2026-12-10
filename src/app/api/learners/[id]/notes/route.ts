import { NextResponse } from 'next/server';
import { getCurrentCaregiver } from '@/lib/auth/session';
import { createNoteForLearner, listNotesForLearner } from '@/lib/database/repositories';
import { caregiverNoteSchema } from '@/lib/validation/schemas';

interface RouteContext {
  params: Promise<{ id: string }>;
}

export async function GET(_request: Request, context: RouteContext) {
  const caregiver = await getCurrentCaregiver();
  if (!caregiver) {
    return NextResponse.json({ error: 'Please sign in as a caregiver.' }, { status: 401 });
  }

  const { id } = await context.params;
  const notes = await listNotesForLearner(caregiver.id, id);
  if (!notes) {
    return NextResponse.json({ error: 'Learner profile not found.' }, { status: 404 });
  }

  return NextResponse.json({ notes });
}

export async function POST(request: Request, context: RouteContext) {
  const caregiver = await getCurrentCaregiver();
  if (!caregiver) {
    return NextResponse.json({ error: 'Please sign in as a caregiver.' }, { status: 401 });
  }

  const { id } = await context.params;
  const body = await request.json().catch(() => null);
  const parsed = caregiverNoteSchema.safeParse(body);
  if (!parsed.success) {
    const firstIssue = parsed.error.issues[0]?.message ?? 'Please write a short note.';
    return NextResponse.json({ error: firstIssue }, { status: 400 });
  }

  const note = await createNoteForLearner(caregiver.id, id, parsed.data.noteText);
  if (!note) {
    return NextResponse.json({ error: 'Learner profile not found.' }, { status: 404 });
  }

  return NextResponse.json({ note }, { status: 201 });
}
