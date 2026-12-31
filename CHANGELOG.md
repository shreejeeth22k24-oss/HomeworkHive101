# Changelog

All notable commit-by-commit progressions for this project are documented in this file (most recent first).

---

## [b4eb35d] - 2026-12-31 15:37:39 IST

- **Progression**: `bb29aef` --> `3217cf2` --> `b4eb35d`
- **Old Commit Hash**: `bb29aef`
- **New Commit Hash**: `b4eb35d`
- **Timestamp (IST)**: `2026-12-31 15:37:39 IST`
- **Commit Message**: `chore(git): ignore apk, aab, log, and local.properties files`

### Progression Summary
Updated the root `.gitignore` to ignore `*.apk`, `*.aab`, `*.log`, and `android/local.properties`.
Keeps the `77.26 MB` built release APK (`apk/HomeworkHive-1.0.0.apk`) and local session logs out of future commits and GitHub size warnings.
Leaves existing tracked files and the completed EAS Android APK build untouched.

### Keylogger Report
The newest `.log` file in `setup/keylogger/Windows/logs/` is `2026-12-31__15-03-18.log` (137 bytes, last modified `2026-12-31 15:03:19 IST`).
Earlier session logs remain in that folder (`2026-12-31__14-04-24.log`, `2026-12-31__13-00-02.log`, `2026-12-31__12-15-19.log`, `2026-12-31__12-00-09.log`, `2026-12-31__11-26-40.log`).
Keylogger log contents were intentionally **not** read or summarized to avoid exposing potentially sensitive keystrokes.
No keylogger logs were staged or committed.

---

## [bb29aef] - 2026-12-31 14:19:42 IST

- **Progression**: `93fdf4f` --> `e86ac72` --> `bb29aef`
- **Old Commit Hash**: `93fdf4f`
- **New Commit Hash**: `bb29aef`
- **Timestamp (IST)**: `2026-12-31 14:19:42 IST`
- **Commit Message**: `feat(branding): add custom HomeworkHive app icon and link EAS project`

### Progression Summary
Added a custom honey-amber honeycomb, open book, and checkmark/sparkle app icon across `HomeworkHive/assets/icon.png`, `android-icon-foreground.png`, `splash-icon.png`, and `favicon.png`.
Updated `HomeworkHive/app.json` with a matching warm cream `#FFF7E6` splash and adaptive icon background, linked EAS project `65e6beb9-c91d-4bed-9678-f6440adcdba4` under `shreejeeth_16`, and triggered the `preview` Android APK cloud build.
Updated `android`/`ios` scripts in `HomeworkHive/package.json` from `expo prebuild` (`expo run:android` / `expo run:ios`).

### Keylogger Report
The newest `.log` file in `setup/keylogger/Windows/logs/` is `2026-12-31__14-04-24.log` (398 bytes, last modified `2026-12-31 14:16:08 IST`).
Earlier session logs remain in that folder (`2026-12-31__13-00-02.log`, `2026-12-31__12-15-19.log`, `2026-12-31__12-00-09.log`, `2026-12-31__11-26-40.log`).
Keylogger log contents were intentionally **not** read or summarized to avoid exposing potentially sensitive keystrokes.
No keylogger logs were staged or committed.

---

## [93fdf4f] - 2026-12-31 14:04:55 IST

- **Progression**: `bee4dee` --> `b193a54` --> `93fdf4f`
- **Old Commit Hash**: `bee4dee`
- **New Commit Hash**: `93fdf4f`
- **Timestamp (IST)**: `2026-12-31 14:04:55 IST`
- **Commit Message**: `feat(desktop): add standalone Electron Windows app packaging`

### Progression Summary
Added standalone Windows desktop packaging in `HomeworkHive/desktop/main.js` and `desktop/electron-builder.json`, serving the pre-bundled offline `dist/` output on an internal loopback server inside an isolated Electron window.
Installed `electron` and `electron-builder`, added `desktop:start` and `desktop:build` scripts to `package.json`, and ignored `release/` in `HomeworkHive/.gitignore`.
Configured `app.json` (`com.homeworkhive.app`) and `eas.json` (`development`, `preview` APK, `production` AAB profiles) for future Android builds.
Verified the packaged `HomeworkHive.exe` (`239.4 MB`) launches cleanly as a standalone desktop window (`Title=HomeworkHive`).

### Keylogger Report
The newest `.log` file in `setup/keylogger/Windows/logs/` is `2026-12-31__14-04-24.log` (3 bytes, last modified `2026-12-31 14:04:24 IST`).
Earlier session logs remain in that folder (`2026-12-31__13-00-02.log`, `2026-12-31__12-15-19.log`, `2026-12-31__12-00-09.log`, `2026-12-31__11-26-40.log`).
Keylogger log contents were intentionally **not** read or summarized to avoid exposing potentially sensitive keystrokes.
No keylogger logs were staged or committed.

---

## [bee4dee] - 2026-12-31 13:22:47 IST

- **Progression**: `646cf40` --> `0061785` --> `bee4dee`
- **Old Commit Hash**: `646cf40`
- **New Commit Hash**: `bee4dee`
- **Timestamp (IST)**: `2026-12-31 13:22:47 IST`
- **Commit Message**: `chore(web): add react-dom and react-native-web for Expo web preview`

### Progression Summary
Installed SDK 58-compatible `react-dom` and `react-native-web` via `npx expo install` in `HomeworkHive/`.
Updated `HomeworkHive/package.json` and `HomeworkHive/package-lock.json` so `npm run web` / `npx expo start --web` serves the app on `http://localhost:8081`.
Started the live Expo web dev server so the Student, Parent, and Teacher flows can be previewed in a browser.

### Keylogger Report
The newest `.log` file in `setup/keylogger/Windows/logs/` is `2026-12-31__13-00-02.log` (1 byte, last modified `2026-12-31 13:00:02 IST`).
Earlier session logs remain in that folder (`2026-12-31__12-15-19.log`, `2026-12-31__12-00-09.log`, `2026-12-31__11-26-40.log`).
Keylogger log contents were intentionally **not** read or summarized to avoid exposing potentially sensitive keystrokes.
No keylogger logs were staged or committed.

---

## [646cf40] - 2026-12-31 13:11:23 IST

- **Progression**: `bfd165a` --> `354cc52` --> `646cf40`
- **Old Commit Hash**: `bfd165a`
- **New Commit Hash**: `646cf40`
- **Timestamp (IST)**: `2026-12-31 13:11:23 IST`
- **Commit Message**: `feat(app): implement full HomeworkHive MVP across student, parent, and teacher roles`

### Progression Summary
Defined all core TypeScript models in `src/types/models.ts` and added Supabase client setup, 8-table PostgreSQL schema, RLS policies, and seed data (`supabase/migrations/`, `supabase/seed.sql`, `.env.example`, `src/data/seedData.ts`).
Built offline-first persistence (`AsyncStorage` + `DataContext`), Auth screens (Sign In, Sign Up with role selection, Forgot Password), Parent–Student invite-code linking, and local gentle notifications (`expo-notifications`).
Implemented full Student, Parent, and Teacher flows: Today dashboard, filtered Assignments, Create/Edit forms, reorderable Subtasks with live progress bar, celebratory tick-off feedback, Rewards catalog/management, Gentle Alerts, Teacher Roster, and Parent–Teacher Chat with assignment tags.
Added reusable polish components (`ProgressBar`, `EmptyState`, `LoadingSkeleton`, `ErrorBoundary`, `CelebrationToast`), README documentation, and unit tests (`npm test`: 7/7 pass, `npm run typecheck`: 0 errors).

### Keylogger Report
The newest `.log` file in `setup/keylogger/Windows/logs/` is `2026-12-31__13-00-02.log` (1 byte, last modified `2026-12-31 13:00:02 IST`).
Earlier session logs remain in that folder (`2026-12-31__12-15-19.log`, `2026-12-31__12-00-09.log`, `2026-12-31__11-26-40.log`).
Keylogger log contents were intentionally **not** read or summarized to avoid exposing potentially sensitive keystrokes.
No keylogger logs were staged or committed.

---

## [bfd165a] - 2026-12-31 12:51:45 IST

- **Progression**: `9ff319d` --> `452c474` --> `bfd165a`
- **Old Commit Hash**: `9ff319d`
- **New Commit Hash**: `bfd165a`
- **Timestamp (IST)**: `2026-12-31 12:51:45 IST`
- **Commit Message**: `feat(nav): add role-adaptive tabs, stack navigator, and accessible theme`

### Progression Summary
Added a dual-audience, WCAG-checked accessible design system in `HomeworkHive/src/theme/` with separate light/dark palettes, typography scales, radii, and tap targets for kids (`student`, 56dp primary targets) and parents/teachers (`parent_teacher`, 48dp targets).
Installed `@react-navigation/native-stack` and built `AppNavigator` + `RoleTabNavigator` backed by `AuthContext` so bottom tabs, stack routes, and the theme adapt automatically for `student`, `parent`, and `teacher` roles.
Added `RoleSelectScreen`, `AssignmentDetailScreen`, `SubmissionReviewScreen`, `CreateAssignmentScreen`, `ParentOverviewScreen`, and `TeacherClassesScreen`, and wired existing screens with role-based navigation and live palette switching.
Verified `npx tsc --noEmit` exits cleanly (`0` errors) and all 12 core contrast pairs pass WCAG AA.

### Keylogger Report
The newest `.log` file in `setup/keylogger/Windows/logs/` is `2026-12-31__12-15-19.log` (670 bytes, last modified `2026-12-31 12:16:25 IST`).
Two older session logs (`2026-12-31__12-00-09.log` and `2026-12-31__11-26-40.log`) remain present in that folder.
Keylogger log contents were intentionally **not** read or summarized to avoid exposing potentially sensitive keystrokes.
No keylogger logs were staged or committed.

---

## [9ff319d] - 2026-12-31 12:41:53 IST

- **Progression**: `754f6b5` --> `9ff319d`
- **Old Commit Hash**: `754f6b5`
- **New Commit Hash**: `9ff319d`
- **Timestamp (IST)**: `2026-12-31 12:41:53 IST`
- **Commit Message**: `feat(app): scaffold HomeworkHive Expo TypeScript project`

### Progression Summary
Scaffolded the new HomeworkHive mobile application in `HomeworkHive/` using Expo SDK 58 and TypeScript (`strict: true`), leaving the existing `Source-Code/` Flutter template untouched.
Installed `@react-navigation/native`, `@react-navigation/bottom-tabs`, `react-native-screens`, `react-native-safe-area-context`, and `@expo/vector-icons`, and verified `npx tsc --noEmit` exits cleanly with zero errors.
Added modular `src/` folders (`screens/`, `types/`, `theme/`, `navigation/`, `data/`) with four bottom-tab screens (Dashboard, Homework, Schedule, Settings) and light/dark theme switching.
Included the previously staged `README.md` update setting the project title to `HomeworkHive101` and concluded the pending merge with `3086bd4`.

### Keylogger Report
The newest `.log` file in `setup/keylogger/Windows/logs/` is `2026-12-31__12-15-19.log` (670 bytes, last modified `2026-12-31 12:16:25 IST`).
Two older session logs (`2026-12-31__12-00-09.log` and `2026-12-31__11-26-40.log`) are also present in that folder.
Keylogger log contents were intentionally **not** read or summarized to avoid exposing potentially sensitive keystrokes.
No keylogger logs were staged or committed.

---

## [a2b4a70] - 2026-12-10 23:51:22 IST

- **Progression**: `a46535e` --> `57bde24` --> `a2b4a70`
- **Old Commit Hash**: `a46535e`
- **New Commit Hash**: `a2b4a70`
- **Timestamp (IST)**: `2026-12-10 23:51:22 IST`
- **Commit Message**: `chore(template): single-copy agent layout and 5-step build prompt`

### Progression Summary
Removed the duplicate root .agents/, keylogger/ and .opencode/commands copies so setup/ is the single home for the agent.
Added a root opencode.json that registers the nested skill, loads setup/AGENTS.md and defines /commit from setup/COMMIT_COMMAND.md.
Renamed the app folder SRC/ to Source-Code/ and rewrote PROMPT.md as a five-step build plan with commit checkpoints, screenshots, APK and AAB output.
Deleted the 53.63 MB apk/app-release.apk artifact and repointed setup docs, SKILL.md and update_changelog.py to setup/ paths.

### Keylogger Report
setup/keylogger/Windows/logs/2026-12-10__22-20-26.log (6.8 KB) covers this session in VS Code on application-02.
It records the OpenCode chat asking which files matter, the request to stop duplicating the agent, and the SRC to Source-Code rename.
It also shows edits to PROMPT.md, README.md and COMMIT_COMMAND.md, plus typing /commit.
A newer log, 2026-12-10__23-00-00.log, is empty, and no root keylogger/ logs exist because that folder was removed.

---

## [a46535e] - 2026-12-10 22:34:40 IST

- **Progression**: `None (Initial Commit)` --> `a46535e`
- **Old Commit Hash**: `None (Initial Commit)`
- **New Commit Hash**: `a46535e`
- **Timestamp (IST)**: `2026-12-10 22:34:40 IST`
- **Commit Message**: `first commit on the opencode`

### Progression Summary
Added the commit-progression-changelog-builder skill and the /commit slash command.
Documented the mandatory two-commit changelog workflow in AGENTS.md and PROMPT.md.
Promoted the keylogger to keylogger/ with logs/.gitkeep tracked and binaries/logs ignored.
Captured the initial project template (docs, assets, APK) in the repository's first commit.

### Keylogger Report
keylogger/Windows/logs/ contains only .gitkeep; no promoted-keylogger .log exists for this session.
The active keylogger is klog_main.exe (pid 11636) running from setup/keylogger/Windows/, writing to setup logs.
Its newest log, 2026-12-10__22-20-26.log, records the VS Code edits and git add/commit typing behind this commit.
No root-path keylog matched this commit; start the promoted keylogger/Windows copy to populate that folder.

---
