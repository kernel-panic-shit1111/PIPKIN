'use client';

import React, { useState } from 'react';
import { TrashIcon } from '@/components/illustrations/BrandIcons';
import type { CaregiverNote } from '@/types';

export function CaregiverNotesPanel({
  learnerId,
  initialNotes,
}: {
  learnerId: string;
  initialNotes: CaregiverNote[];
}) {
  const [notes, setNotes] = useState<CaregiverNote[]>(initialNotes);
  const [noteText, setNoteText] = useState('');
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);

  const handleAddNote = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setStatusMessage(null);

    if (!noteText.trim()) {
      setError('Please write a short note before saving.');
      return;
    }

    setSaving(true);
    try {
      const res = await fetch(`/api/learners/${learnerId}/notes`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ noteText: noteText.trim() }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setError(data.error ?? 'Could not save note. Please try again.');
        setSaving(false);
        return;
      }

      setNotes((prev) => [data.note, ...prev]);
      setNoteText('');
      setStatusMessage('Private caregiver note saved.');
      setSaving(false);
    } catch {
      setError('Network error. Your note was not saved. Please try again.');
      setSaving(false);
    }
  };

  const handleDeleteNote = async (noteId: string) => {
    setError(null);
    try {
      const res = await fetch(`/api/learners/${learnerId}/notes/${noteId}`, {
        method: 'DELETE',
      });
      if (!res.ok) {
        setError('Could not remove note. Please try again.');
        return;
      }
      setNotes((prev) => prev.filter((n) => n.id !== noteId));
    } catch {
      setError('Network error while removing note.');
    }
  };

  return (
    <section aria-labelledby="private-notes-heading" className="pipkin-card p-6 space-y-5">
      <div className="space-y-1">
        <div className="flex flex-wrap items-center gap-2">
          <h2 id="private-notes-heading" className="text-xl font-bold text-[var(--pipkin-ink)]">
            Private caregiver notes
          </h2>
          <span className="rounded-[6px] bg-[var(--pipkin-ochre)] px-2 py-0.5 text-xs font-bold text-[var(--pipkin-ink)]">
            Visible only to you
          </span>
        </div>
        <p className="text-sm text-[var(--pipkin-muted-ink)]">
          Keep brief reminders about what worked well, preferred settings, or questions for an
          educator. Notes are never shown in child mode.
        </p>
      </div>

      <form onSubmit={handleAddNote} className="space-y-3">
        <div>
          <label htmlFor="caregiver-note-input" className="block text-sm font-bold text-[var(--pipkin-ink)] mb-1">
            Add a private note
          </label>
          <textarea
            id="caregiver-note-input"
            rows={3}
            maxLength={600}
            value={noteText}
            onChange={(e) => setNoteText(e.target.value)}
            placeholder="Example: Liked the Washing Hands steps with large text and audio off."
            className="pipkin-input min-h-[92px]"
          />
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <button type="submit" disabled={saving} className="pipkin-btn pipkin-btn-primary text-sm">
            {saving ? 'Saving note...' : 'Save private note'}
          </button>
          {statusMessage && (
            <span role="status" className="text-sm font-bold text-[var(--pipkin-success)]">
              {statusMessage}
            </span>
          )}
          {error && (
            <span role="alert" className="text-sm font-bold text-[var(--pipkin-danger)]">
              {error}
            </span>
          )}
        </div>
      </form>

      {notes.length === 0 ? (
        <p className="rounded-[12px] bg-[var(--pipkin-page)] p-4 text-sm text-[var(--pipkin-muted-ink)]">
          No private caregiver notes yet.
        </p>
      ) : (
        <ul className="space-y-3">
          {notes.map((note) => (
            <li
              key={note.id}
              className="flex items-start justify-between gap-4 rounded-[12px] border border-[var(--pipkin-border)] bg-[var(--pipkin-surface-subtle)] p-4"
            >
              <div className="space-y-1 min-w-0 flex-1">
                <p className="text-sm text-[var(--pipkin-ink)] whitespace-pre-wrap break-words">
                  {note.noteText}
                </p>
                <p className="text-xs text-[var(--pipkin-muted-ink)]">
                  Saved {new Date(note.createdAt).toLocaleDateString('en-US', { dateStyle: 'medium' })}
                </p>
              </div>
              <button
                type="button"
                onClick={() => handleDeleteNote(note.id)}
                className="pipkin-btn pipkin-btn-secondary min-h-[40px] px-3 py-1.5 text-xs"
                aria-label="Delete private note"
              >
                <TrashIcon size={16} />
                <span>Remove</span>
              </button>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
