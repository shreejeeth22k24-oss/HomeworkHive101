-- HomeworkHive Demo Seed Data
-- Run AFTER creating 3 auth users in Supabase Auth and replacing the UUIDs below:
--   Student: aarav.student@demo.homeworkhive.app  -> 11111111-1111-1111-1111-111111111111
--   Parent:  meera.parent@demo.homeworkhive.app   -> 22222222-2222-2222-2222-222222222222
--   Teacher: rao.teacher@demo.homeworkhive.app    -> 33333333-3333-3333-3333-333333333333

-- Profiles
insert into public.profiles (id, name, role, email, avatar_emoji, subtitle, grade_level, room_number, reward_points, streak_days, invite_code)
values
  ('11111111-1111-1111-1111-111111111111', 'Aarav Patel', 'student', 'aarav.student@demo.homeworkhive.app', '🐝', 'Grade 7 · Room 204', 'Grade 7', 'Room 204', 140, 5, 'HIVE-4821'),
  ('22222222-2222-2222-2222-222222222222', 'Meera Patel', 'parent',  'meera.parent@demo.homeworkhive.app',  '🌟', 'Guardian of Aarav Patel', null, null, 0, 0, null),
  ('33333333-3333-3333-3333-333333333333', 'Mr. Rao',     'teacher', 'rao.teacher@demo.homeworkhive.app',   '📚', 'Mathematics & Science', null, 'Room 204', 0, 0, null)
on conflict (id) do nothing;

-- Parent-Student Link
insert into public.parent_student_links (id, parent_id, student_id, relationship, status, invite_code, verified_at)
values
  ('aaaa1111-1111-1111-1111-111111111111', '22222222-2222-2222-2222-222222222222', '11111111-1111-1111-1111-111111111111', 'mother', 'active', 'HIVE-4821', now())
on conflict (id) do nothing;

-- 4 Subjects
insert into public.subjects (id, name, color, code, icon, grade_level, teacher_id)
values
  ('bbbb1111-1111-1111-1111-111111111111', 'Mathematics',      '#2563EB', 'MATH-7', 'calculator-outline', 'Grade 7', '33333333-3333-3333-3333-333333333333'),
  ('bbbb2222-2222-2222-2222-222222222222', 'Physics',          '#7C3AED', 'PHYS-7', 'flask-outline',      'Grade 7', '33333333-3333-3333-3333-333333333333'),
  ('bbbb3333-3333-3333-3333-333333333333', 'Literature',       '#059669', 'LIT-7',  'book-outline',       'Grade 7', '33333333-3333-3333-3333-333333333333'),
  ('bbbb4444-4444-4444-4444-444444444444', 'Computer Science', '#D97706', 'CS-7',   'code-slash-outline', 'Grade 7', '33333333-3333-3333-3333-333333333333')
on conflict (id) do nothing;

-- 6 Assignments (including 2 multi-step projects)
insert into public.assignments (id, title, subject_id, teacher_id, student_id, due_date, due_label, priority, status, notes, points, estimated_minutes)
values
  ('cccc1111-1111-1111-1111-111111111111', 'Quadratic Equations Worksheet', 'bbbb1111-1111-1111-1111-111111111111', '33333333-3333-3333-3333-333333333333', '11111111-1111-1111-1111-111111111111', current_date,     'Today · 5:00 PM',    'high',   'pending',     'Complete problems 1–15 and show full working.', 25, 40),
  ('cccc2222-2222-2222-2222-222222222222', 'Solar Oven Science Project',    'bbbb2222-2222-2222-2222-222222222222', '33333333-3333-3333-3333-333333333333', '11111111-1111-1111-1111-111111111111', current_date + 2, 'In 2 days',          'high',   'in_progress', 'Multi-step group project. Record temperature every 5 minutes.', 60, 120),
  ('cccc3333-3333-3333-3333-333333333333', 'Fractions Warm-Up Drill',       'bbbb1111-1111-1111-1111-111111111111', '33333333-3333-3333-3333-333333333333', '11111111-1111-1111-1111-111111111111', current_date - 1, 'Yesterday (Overdue)','high',   'pending',     'Quick 10-question refresher before Friday quiz.', 15, 20),
  ('cccc4444-4444-4444-4444-444444444444', 'Book Report & Poster Project',  'bbbb3333-3333-3333-3333-333333333333', '33333333-3333-3333-3333-333333333333', '11111111-1111-1111-1111-111111111111', current_date + 4, 'In 4 days',          'medium', 'in_progress', 'Multi-step project: read chapter, draft review, design poster.', 50, 90),
  ('cccc5555-5555-5555-5555-555555555555', 'Binary Numbers Practice',       'bbbb4444-4444-4444-4444-444444444444', '33333333-3333-3333-3333-333333333333', '11111111-1111-1111-1111-111111111111', current_date + 1, 'Tomorrow · 9:00 AM', 'medium', 'pending',     'Convert 8 decimal numbers to 8-bit binary.', 20, 25),
  ('cccc6666-6666-6666-6666-666666666666', 'SQL Normalization Quiz Prep',   'bbbb4444-4444-4444-4444-444444444444', '33333333-3333-3333-3333-333333333333', '11111111-1111-1111-1111-111111111111', current_date - 2, 'Submitted',          'low',    'completed',   'Reviewed 1NF, 2NF, and 3NF examples.', 30, 35)
on conflict (id) do nothing;

-- Subtasks for the 2 multi-step projects
insert into public.subtasks (id, assignment_id, title, is_completed, sort_order)
values
  ('dddd1111-1111-1111-1111-111111111111', 'cccc2222-2222-2222-2222-222222222222', 'Gather cardboard box & foil', true,  0),
  ('dddd2222-2222-2222-2222-222222222222', 'cccc2222-2222-2222-2222-222222222222', 'Line reflector panel neatly', true,  1),
  ('dddd3333-3333-3333-3333-333333333333', 'cccc2222-2222-2222-2222-222222222222', 'Run 20-minute sunlight test', false, 2),
  ('dddd4444-4444-4444-4444-444444444444', 'cccc2222-2222-2222-2222-222222222222', 'Plot temperature graph',      false, 3),
  ('dddd5555-5555-5555-5555-555555555555', 'cccc4444-4444-4444-4444-444444444444', 'Finish reading Chapter 4',    true,  0),
  ('dddd6666-6666-6666-6666-666666666666', 'cccc4444-4444-4444-4444-444444444444', 'Write 150-word summary',      false, 1),
  ('dddd7777-7777-7777-7777-777777777777', 'cccc4444-4444-4444-4444-444444444444', 'Sketch poster layout',        false, 2)
on conflict (id) do nothing;

-- Sample Rewards
insert into public.rewards (id, title, description, cost_points, icon, created_by_id, is_active)
values
  ('eeee1111-1111-1111-1111-111111111111', '30 min Extra Gaming',     'Valid Friday evening or weekend', 80,  'game-controller-outline', '22222222-2222-2222-2222-222222222222', true),
  ('eeee2222-2222-2222-2222-222222222222', 'Pick Family Movie Night', 'Choose the Saturday movie',       120, 'film-outline',            '22222222-2222-2222-2222-222222222222', true),
  ('eeee3333-3333-3333-3333-333333333333', 'Ice Cream Treat',         'Trip to the neighborhood shop',   150, 'ice-cream-outline',       '22222222-2222-2222-2222-222222222222', true)
on conflict (id) do nothing;

-- Sample Pending Redemption
insert into public.reward_redemptions (id, reward_id, student_id, points_spent, status, note)
values
  ('ffff1111-1111-1111-1111-111111111111', 'eeee1111-1111-1111-1111-111111111111', '11111111-1111-1111-1111-111111111111', 80, 'pending', 'Finished my math warm-up!')
on conflict (id) do nothing;

-- 2 Parent-Teacher Messages
insert into public.messages (id, thread_id, sender_id, recipient_id, body, type, assignment_id, student_id)
values
  ('99991111-1111-1111-1111-111111111111', 'thread-meera-rao', '33333333-3333-3333-3333-333333333333', '22222222-2222-2222-2222-222222222222', 'Hi Meera! Just a gentle heads-up that Aarav still has the Fractions Warm-Up Drill pending from yesterday.', 'reminder', 'cccc3333-3333-3333-3333-333333333333', '11111111-1111-1111-1111-111111111111'),
  ('99992222-2222-2222-2222-222222222222', 'thread-meera-rao', '22222222-2222-2222-2222-222222222222', '33333333-3333-3333-3333-333333333333', 'Thanks Mr. Rao! We will sit together right after dinner and wrap it up tonight.', 'text', 'cccc3333-3333-3333-3333-333333333333', '11111111-1111-1111-1111-111111111111')
on conflict (id) do nothing;
