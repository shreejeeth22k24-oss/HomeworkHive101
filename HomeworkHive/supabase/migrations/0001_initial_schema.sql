-- HomeworkHive Initial Schema (8 tables)
-- Run in Supabase SQL Editor or via: supabase db push

create extension if not exists "pgcrypto";

-- ---------------------------------------------------------------------------
-- 1. profiles
-- ---------------------------------------------------------------------------
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  name text not null,
  role text not null check (role in ('student', 'parent', 'teacher')),
  email text,
  avatar_url text,
  avatar_emoji text default '🐝',
  subtitle text,
  grade_level text,
  room_number text,
  reward_points integer not null default 0 check (reward_points >= 0),
  streak_days integer not null default 0 check (streak_days >= 0),
  invite_code text unique,
  preferred_theme text not null default 'system' check (preferred_theme in ('system', 'light', 'dark')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- ---------------------------------------------------------------------------
-- 2. parent_student_links
-- ---------------------------------------------------------------------------
create table if not exists public.parent_student_links (
  id uuid primary key default gen_random_uuid(),
  parent_id uuid not null references public.profiles(id) on delete cascade,
  student_id uuid not null references public.profiles(id) on delete cascade,
  relationship text not null default 'guardian' check (relationship in ('mother', 'father', 'guardian', 'other')),
  status text not null default 'pending' check (status in ('pending', 'active', 'revoked')),
  invite_code text,
  linked_at timestamptz not null default now(),
  verified_at timestamptz,
  revoked_at timestamptz,
  unique (parent_id, student_id)
);

-- ---------------------------------------------------------------------------
-- 3. subjects
-- ---------------------------------------------------------------------------
create table if not exists public.subjects (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  color text not null default '#2563EB',
  code text,
  icon text default 'book-outline',
  grade_level text,
  teacher_id uuid references public.profiles(id) on delete set null,
  archived boolean not null default false,
  created_at timestamptz not null default now()
);

-- ---------------------------------------------------------------------------
-- 4. assignments
-- ---------------------------------------------------------------------------
create table if not exists public.assignments (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  subject_id uuid not null references public.subjects(id) on delete cascade,
  teacher_id uuid references public.profiles(id) on delete set null,
  student_id uuid references public.profiles(id) on delete cascade,
  due_date date not null,
  due_label text not null,
  priority text not null default 'medium' check (priority in ('high', 'medium', 'low')),
  status text not null default 'pending' check (status in ('pending', 'in_progress', 'completed')),
  notes text,
  points integer not null default 10 check (points >= 0),
  estimated_minutes integer,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  completed_at timestamptz
);

create index if not exists idx_assignments_student_due on public.assignments(student_id, due_date);
create index if not exists idx_assignments_subject on public.assignments(subject_id);

-- ---------------------------------------------------------------------------
-- 5. subtasks
-- ---------------------------------------------------------------------------
create table if not exists public.subtasks (
  id uuid primary key default gen_random_uuid(),
  assignment_id uuid not null references public.assignments(id) on delete cascade,
  title text not null,
  is_completed boolean not null default false,
  sort_order integer not null default 0,
  due_date date,
  created_at timestamptz not null default now(),
  completed_at timestamptz
);

create index if not exists idx_subtasks_assignment on public.subtasks(assignment_id, sort_order);

-- ---------------------------------------------------------------------------
-- 6. rewards
-- ---------------------------------------------------------------------------
create table if not exists public.rewards (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  description text,
  cost_points integer not null check (cost_points > 0),
  icon text default 'gift-outline',
  created_by_id uuid not null references public.profiles(id) on delete cascade,
  is_active boolean not null default true,
  created_at timestamptz not null default now()
);

-- ---------------------------------------------------------------------------
-- 7. reward_redemptions
-- ---------------------------------------------------------------------------
create table if not exists public.reward_redemptions (
  id uuid primary key default gen_random_uuid(),
  reward_id uuid not null references public.rewards(id) on delete cascade,
  student_id uuid not null references public.profiles(id) on delete cascade,
  points_spent integer not null check (points_spent > 0),
  status text not null default 'pending' check (status in ('pending', 'approved', 'rejected', 'fulfilled')),
  requested_at timestamptz not null default now(),
  reviewed_by_id uuid references public.profiles(id) on delete set null,
  reviewed_at timestamptz,
  fulfilled_at timestamptz,
  note text
);

create index if not exists idx_redemptions_student on public.reward_redemptions(student_id, status);

-- ---------------------------------------------------------------------------
-- 8. messages
-- ---------------------------------------------------------------------------
create table if not exists public.messages (
  id uuid primary key default gen_random_uuid(),
  thread_id text not null,
  sender_id uuid not null references public.profiles(id) on delete cascade,
  recipient_id uuid not null references public.profiles(id) on delete cascade,
  body text not null,
  type text not null default 'text' check (type in ('text', 'reminder', 'praise', 'status_update')),
  assignment_id uuid references public.assignments(id) on delete set null,
  student_id uuid references public.profiles(id) on delete set null,
  sent_at timestamptz not null default now(),
  read_at timestamptz
);

create index if not exists idx_messages_thread on public.messages(thread_id, sent_at);

-- Updated-at trigger helper
create or replace function public.handle_updated_at()
returns trigger language plpgsql as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists trg_profiles_updated_at on public.profiles;
create trigger trg_profiles_updated_at
  before update on public.profiles
  for each row execute function public.handle_updated_at();

drop trigger if exists trg_assignments_updated_at on public.assignments;
create trigger trg_assignments_updated_at
  before update on public.assignments
  for each row execute function public.handle_updated_at();
