-- HomeworkHive Row Level Security (RLS) Policies
-- Principles:
--   - Students access only their own assignments, subtasks, redemptions, and profile.
--   - Parents view linked children's tasks/subtasks, create/manage rewards, approve redemptions,
--     and message teachers.
--   - Teachers view/manage subjects & assignments they teach and message parents about class tasks.

alter table public.profiles enable row level security;
alter table public.parent_student_links enable row level security;
alter table public.subjects enable row level security;
alter table public.assignments enable row level security;
alter table public.subtasks enable row level security;
alter table public.rewards enable row level security;
alter table public.reward_redemptions enable row level security;
alter table public.messages enable row level security;

-- Helper functions (security definer avoids RLS recursion)
create or replace function public.current_user_role()
returns text language sql stable security definer as $$
  select role from public.profiles where id = auth.uid();
$$;

create or replace function public.is_parent_of(target_student uuid)
returns boolean language sql stable security definer as $$
  select exists (
    select 1
    from public.parent_student_links
    where parent_id = auth.uid()
      and student_id = target_student
      and status = 'active'
  );
$$;

create or replace function public.is_teacher_of_subject(target_subject uuid)
returns boolean language sql stable security definer as $$
  select exists (
    select 1
    from public.subjects
    where id = target_subject
      and teacher_id = auth.uid()
  );
$$;

-- ---------------------------------------------------------------------------
-- profiles
-- ---------------------------------------------------------------------------
create policy "profiles_select_self_or_related"
  on public.profiles for select using (
    id = auth.uid()
    or public.is_parent_of(id)
    or public.current_user_role() = 'teacher'
    or (public.current_user_role() = 'parent' and role = 'teacher')
  );

create policy "profiles_insert_self"
  on public.profiles for insert with check (id = auth.uid());

create policy "profiles_update_self"
  on public.profiles for update using (id = auth.uid())
  with check (id = auth.uid());

-- ---------------------------------------------------------------------------
-- parent_student_links
-- ---------------------------------------------------------------------------
create policy "links_select_participants"
  on public.parent_student_links for select using (
    parent_id = auth.uid()
    or student_id = auth.uid()
    or public.current_user_role() = 'teacher'
  );

create policy "links_insert_parent"
  on public.parent_student_links for insert with check (
    parent_id = auth.uid() and public.current_user_role() = 'parent'
  );

create policy "links_update_participants"
  on public.parent_student_links for update using (
    parent_id = auth.uid() or student_id = auth.uid()
  );

-- ---------------------------------------------------------------------------
-- subjects
-- ---------------------------------------------------------------------------
create policy "subjects_select_authenticated"
  on public.subjects for select using (auth.uid() is not null);

create policy "subjects_manage_teacher"
  on public.subjects for all using (teacher_id = auth.uid())
  with check (teacher_id = auth.uid() and public.current_user_role() = 'teacher');

-- ---------------------------------------------------------------------------
-- assignments
-- ---------------------------------------------------------------------------
create policy "assignments_select_role_scoped"
  on public.assignments for select using (
    student_id = auth.uid()
    or teacher_id = auth.uid()
    or public.is_teacher_of_subject(subject_id)
    or (student_id is not null and public.is_parent_of(student_id))
  );

create policy "assignments_insert_student_or_teacher"
  on public.assignments for insert with check (
    (student_id = auth.uid() and public.current_user_role() = 'student')
    or (teacher_id = auth.uid() and public.current_user_role() = 'teacher')
  );

create policy "assignments_update_student_or_teacher"
  on public.assignments for update using (
    student_id = auth.uid()
    or teacher_id = auth.uid()
    or public.is_teacher_of_subject(subject_id)
  );

create policy "assignments_delete_student_or_teacher"
  on public.assignments for delete using (
    student_id = auth.uid()
    or teacher_id = auth.uid()
  );

-- ---------------------------------------------------------------------------
-- subtasks
-- ---------------------------------------------------------------------------
create policy "subtasks_select_via_assignment"
  on public.subtasks for select using (
    exists (
      select 1 from public.assignments a
      where a.id = subtasks.assignment_id
        and (
          a.student_id = auth.uid()
          or a.teacher_id = auth.uid()
          or (a.student_id is not null and public.is_parent_of(a.student_id))
        )
    )
  );

create policy "subtasks_manage_student_or_teacher"
  on public.subtasks for all using (
    exists (
      select 1 from public.assignments a
      where a.id = subtasks.assignment_id
        and (a.student_id = auth.uid() or a.teacher_id = auth.uid())
    )
  );

-- ---------------------------------------------------------------------------
-- rewards
-- ---------------------------------------------------------------------------
create policy "rewards_select_active_for_family"
  on public.rewards for select using (
    created_by_id = auth.uid()
    or (is_active = true and public.is_parent_of(auth.uid()) = false and exists (
      select 1 from public.parent_student_links l
      where l.parent_id = rewards.created_by_id
        and l.student_id = auth.uid()
        and l.status = 'active'
    ))
  );

create policy "rewards_manage_parent"
  on public.rewards for all using (created_by_id = auth.uid())
  with check (created_by_id = auth.uid() and public.current_user_role() = 'parent');

-- ---------------------------------------------------------------------------
-- reward_redemptions
-- ---------------------------------------------------------------------------
create policy "redemptions_select_student_or_parent"
  on public.reward_redemptions for select using (
    student_id = auth.uid()
    or public.is_parent_of(student_id)
  );

create policy "redemptions_insert_student"
  on public.reward_redemptions for insert with check (
    student_id = auth.uid() and public.current_user_role() = 'student'
  );

create policy "redemptions_update_parent"
  on public.reward_redemptions for update using (
    public.is_parent_of(student_id) and public.current_user_role() = 'parent'
  );

-- ---------------------------------------------------------------------------
-- messages
-- ---------------------------------------------------------------------------
create policy "messages_select_participants"
  on public.messages for select using (
    sender_id = auth.uid() or recipient_id = auth.uid()
  );

create policy "messages_insert_sender"
  on public.messages for insert with check (
    sender_id = auth.uid()
    and (
      public.current_user_role() in ('parent', 'teacher')
      or (student_id = auth.uid())
    )
  );

create policy "messages_update_read_receipt"
  on public.messages for update using (recipient_id = auth.uid())
  with check (recipient_id = auth.uid());
