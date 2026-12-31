# HomeworkHive

A friendly, accessible, offline-first mobile app built with **React Native (Expo SDK 58) + TypeScript** for **Students**, **Parents**, and **Teachers**.

## Features Implemented

### Core & Database (Phase 2)
- **Supabase client** (`src/services/db.ts`) configured via `EXPO_PUBLIC_SUPABASE_URL` / `EXPO_PUBLIC_SUPABASE_ANON_KEY`, with automatic offline fallback to **AsyncStorage** (`src/services/storage.ts`).
- **PostgreSQL schema** for all 8 tables (`supabase/migrations/0001_initial_schema.sql`): `profiles`, `parent_student_links`, `subjects`, `assignments`, `subtasks`, `rewards`, `reward_redemptions`, `messages`.
- **Row Level Security (RLS)** policies (`supabase/migrations/0002_rls_policies.sql`) enforcing student ownership, linked parent read/reward-approval access, and teacher class/messaging access.
- **Seed data** (`supabase/seed.sql` + `src/data/seedData.ts`): demo Student, Parent, and Teacher accounts, 4 subjects, 6 assignments (including 2 multi-step projects with subtasks), sample rewards, 1 pending redemption, and 2 parent–teacher messages.
- **Auth flow**: Sign In, Sign Up (with Student / Parent / Teacher role selector), Forgot Password, and quick offline demo role buttons.
- **Parent–Student linking**: Students see their invite code (demo: `HIVE-4821`) in **Settings**; parents link via **Parent Overview → Link Child**.

### Role-Adaptive Views (Phases 3–5)
- **Student**: Today / Focus dashboard (stars balance, streak, due today & overdue), filterable Assignments list (subject, status, priority, due-date sort), Create/Edit Assignment form, Project Breakdown with reorderable subtasks & live progress bar, celebratory tick-off feedback, and Rewards Catalog.
- **Parent**: Overview dashboard with child switcher, summary cards, read-only Pending & Missing Work oversight, Gentle Alerts Center, Reward Creation & Redemption Approval, and Parent–Teacher Chat.
- **Teacher**: Class roster with subject completion rates and flagged missing work, Post Class Assignment modal syncing to enrolled students, and Parent–Teacher Chat with optional assignment tagging.

### Polish & Reliability (Phase 6)
- Dual-audience, WCAG AA-checked accessible design system (`src/theme/`) with warm kid-friendly palette (`56dp` targets) and crisp scannable parent/teacher slate palette (`48dp` targets), both in Light and Dark modes.
- Gentle local notifications via `expo-notifications` (`src/services/notifications.ts`).
- Reusable `ProgressBar`, `EmptyState`, `LoadingSkeleton`, `CelebrationToast`, and `ErrorBoundary` components (`src/components/`).
- Unit tests for point calculation, overdue/status logic, subtask progress, filtering, and invite code validation (`src/utils/__tests__/homeworkLogic.test.mjs`).

---

## Setup & Running Locally

```powershell
cd HomeworkHive
npm install
npm start          # Launch Expo Dev Server (Expo Go QR)
npm run android    # Run on Android emulator / device
npm run web        # Run web preview
```

### Type Check & Unit Tests
```powershell
npm run typecheck  # tsc --noEmit
npm test           # node --experimental-strip-types --test ...
```

---

## Supabase Configuration (Optional)

By default, HomeworkHive runs cleanly offline using `AsyncStorage` seeded with demo data. To connect a live Supabase project:

1. Copy `.env.example` to `.env`:
   ```powershell
   Copy-Item .env.example .env
   ```
2. Set your project values from **Supabase Dashboard → Project Settings → API**:
   ```env
   EXPO_PUBLIC_SUPABASE_URL=https://YOUR_PROJECT_REF.supabase.co
   EXPO_PUBLIC_SUPABASE_ANON_KEY=YOUR_SUPABASE_ANON_KEY
   ```
3. Run the SQL files in order inside the Supabase SQL Editor (or via Supabase CLI):
   1. `supabase/migrations/0001_initial_schema.sql`
   2. `supabase/migrations/0002_rls_policies.sql`
   3. Create 3 Auth users in **Authentication → Users**, replace the placeholder UUIDs in `supabase/seed.sql`, and run `supabase/seed.sql`.
4. Restart the Expo dev server with `npx expo start -c`.

### Demo Accounts (Offline Mode)
- **Student:** `student@homeworkhive.app` (invite code: `HIVE-4821`)
- **Parent:** `parent@homeworkhive.app`
- **Teacher:** `teacher@homeworkhive.app`
*(Any password with 6+ characters signs in locally in offline demo mode.)*
