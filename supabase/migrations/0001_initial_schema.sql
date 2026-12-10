-- Pipkin PostgreSQL / Supabase Migration with Row Level Security
-- Safe minimal schema: no diagnostic labels, medical data, voice recordings, or fine-grained child tracking.

create extension if not exists "pgcrypto";

create table if not exists public.learner_profiles (
  id uuid primary key default gen_random_uuid(),
  caregiver_id uuid not null references auth.users(id) on delete cascade,
  display_name text not null check (char_length(display_name) between 1 and 40),
  avatar_key text not null default 'sprout',
  language text not null default 'en',
  preferences jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.activity_progress (
  id uuid primary key default gen_random_uuid(),
  learner_id uuid not null references public.learner_profiles(id) on delete cascade,
  activity_id text not null,
  learning_area text not null,
  status text not null check (status in ('started', 'explored', 'completed', 'paused')),
  started_at timestamptz not null default now(),
  last_activity_at timestamptz not null default now(),
  completed_at timestamptz,
  unique (learner_id, activity_id)
);

create table if not exists public.caregiver_notes (
  id uuid primary key default gen_random_uuid(),
  learner_id uuid not null references public.learner_profiles(id) on delete cascade,
  caregiver_id uuid not null references auth.users(id) on delete cascade,
  note_text text not null check (char_length(note_text) between 1 and 600),
  created_at timestamptz not null default now()
);

alter table public.learner_profiles enable row level security;
alter table public.activity_progress enable row level security;
alter table public.caregiver_notes enable row level security;

create policy "Caregivers manage only their own learner profiles"
  on public.learner_profiles
  for all
  using (auth.uid() = caregiver_id)
  with check (auth.uid() = caregiver_id);

create policy "Caregivers access progress only for their own learners"
  on public.activity_progress
  for all
  using (
    exists (
      select 1 from public.learner_profiles lp
      where lp.id = activity_progress.learner_id
        and lp.caregiver_id = auth.uid()
    )
  )
  with check (
    exists (
      select 1 from public.learner_profiles lp
      where lp.id = activity_progress.learner_id
        and lp.caregiver_id = auth.uid()
    )
  );

create policy "Caregivers manage only their own private notes"
  on public.caregiver_notes
  for all
  using (
    auth.uid() = caregiver_id
    and exists (
      select 1 from public.learner_profiles lp
      where lp.id = caregiver_notes.learner_id
        and lp.caregiver_id = auth.uid()
    )
  )
  with check (
    auth.uid() = caregiver_id
    and exists (
      select 1 from public.learner_profiles lp
      where lp.id = caregiver_notes.learner_id
        and lp.caregiver_id = auth.uid()
    )
  );
