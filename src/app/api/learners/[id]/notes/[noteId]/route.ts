import { NextResponse } from 'next/server';
import { getCurrentCaregiver } from '@/lib/auth/session';
import { deleteNoteForLearner } from '@/lib/database/repositories';

interface RouteContext {
  params: Promise<{ id: string; noteId: string }>;
}

export async function DELETE(_request: Request, context: RouteContext) {
  const caregiver = await getCurrentCaregiver();
  if (!caregiver) {
    return NextResponse.json({ error: 'Please sign in as a caregiver.' }, { status: 401 });
  }

  const { id, noteId } = await context.params;
  const deleted = await deleteNoteForLearner(caregiver.id, id, noteId);
  if (!deleted) {
    return NextResponse.json({ error: 'Note not found.' }, { status: 404 });
  }

  return NextResponse.json({ deleted: true });
}
