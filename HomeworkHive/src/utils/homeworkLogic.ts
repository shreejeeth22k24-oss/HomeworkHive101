import type { Assignment, AssignmentPriority, AssignmentStatus, Subtask } from '../types';

export type AssignmentFilterStatus = 'all' | AssignmentStatus | 'overdue';

export interface AssignmentFilterOptions {
  subjectId?: string | 'all';
  status?: AssignmentFilterStatus;
  priority?: AssignmentPriority | 'all';
  sortByDue?: 'asc' | 'desc';
}

/** Returns today's local calendar date as YYYY-MM-DD. */
export function getTodayISO(referenceDate: Date = new Date()): string {
  const y = referenceDate.getFullYear();
  const m = String(referenceDate.getMonth() + 1).padStart(2, '0');
  const d = String(referenceDate.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

/** Shift a YYYY-MM-DD date string by N days. */
export function addDaysISO(baseISO: string, days: number): string {
  const [y, m, d] = baseISO.split('-').map(Number);
  const dt = new Date(y, m - 1, d);
  dt.setDate(dt.getDate() + days);
  return getTodayISO(dt);
}

/** True when an assignment is not completed and its due date is strictly before today. */
export function isAssignmentOverdue(
  assignment: Pick<Assignment, 'dueDate' | 'status'>,
  todayISO: string = getTodayISO()
): boolean {
  if (assignment.status === 'completed') return false;
  return assignment.dueDate < todayISO;
}

/** True when an assignment is due today and not completed. */
export function isAssignmentDueToday(
  assignment: Pick<Assignment, 'dueDate' | 'status'>,
  todayISO: string = getTodayISO()
): boolean {
  if (assignment.status === 'completed') return false;
  return assignment.dueDate === todayISO;
}

/** Derive display status including 'overdue'. */
export function getEffectiveStatus(
  assignment: Pick<Assignment, 'dueDate' | 'status'>,
  todayISO: string = getTodayISO()
): AssignmentStatus | 'overdue' {
  if (isAssignmentOverdue(assignment, todayISO)) return 'overdue';
  return assignment.status;
}

/** Calculate subtask completion percentage (0..100). */
export function calculateSubtaskProgress(subtasks: Pick<Subtask, 'isCompleted'>[]): number {
  if (subtasks.length === 0) return 0;
  const done = subtasks.filter((s) => s.isCompleted).length;
  return Math.round((done / subtasks.length) * 100);
}

/** Calculate points delta when toggling an assignment or subtask. */
export function calculateCompletionPointDelta(
  wasCompleted: boolean,
  nowCompleted: boolean,
  pointValue: number
): number {
  if (wasCompleted === nowCompleted) return 0;
  return nowCompleted ? Math.max(0, pointValue) : -Math.max(0, pointValue);
}

/** Safe non-negative points balance update. */
export function applyPointDelta(currentPoints: number, delta: number): number {
  return Math.max(0, currentPoints + delta);
}

/** Subtask tick-off awards a small encouraging bonus (5 pts). */
export const SUBTASK_POINTS = 5;

/** Check if a student can afford a reward. */
export function canRedeemReward(studentPoints: number, costPoints: number): boolean {
  return costPoints > 0 && studentPoints >= costPoints;
}

/** Filter and sort assignments cleanly for lists and oversight views. */
export function filterAndSortAssignments(
  assignments: Assignment[],
  options: AssignmentFilterOptions,
  todayISO: string = getTodayISO()
): Assignment[] {
  const { subjectId = 'all', status = 'all', priority = 'all', sortByDue = 'asc' } = options;

  return assignments
    .filter((item) => {
      if (subjectId !== 'all' && (item.subjectId ?? item.subject.id) !== subjectId) return false;
      if (priority !== 'all' && item.priority !== priority) return false;
      if (status === 'overdue') return isAssignmentOverdue(item, todayISO);
      if (status !== 'all' && item.status !== status) return false;
      return true;
    })
    .slice()
    .sort((a, b) =>
      sortByDue === 'asc'
        ? a.dueDate.localeCompare(b.dueDate)
        : b.dueDate.localeCompare(a.dueDate)
    );
}

/** Compute summary counts for dashboards. */
export function computeAssignmentSummary(
  assignments: Assignment[],
  todayISO: string = getTodayISO()
) {
  let pending = 0;
  let inProgress = 0;
  let completed = 0;
  let overdue = 0;
  let dueToday = 0;

  for (const a of assignments) {
    if (a.status === 'completed') {
      completed += 1;
      continue;
    }
    if (a.status === 'in_progress') inProgress += 1;
    else pending += 1;

    if (isAssignmentOverdue(a, todayISO)) overdue += 1;
    if (isAssignmentDueToday(a, todayISO)) dueToday += 1;
  }

  const total = assignments.length;
  const completionRate = total === 0 ? 0 : Math.round((completed / total) * 100);
  return { total, pending, inProgress, completed, overdue, dueToday, completionRate };
}

/** Validate a HomeworkHive invite code (e.g., HIVE-4821). */
export function normalizeInviteCode(raw: string): string {
  return raw.trim().toUpperCase().replace(/\s+/g, '');
}

export function isValidInviteCode(raw: string): boolean {
  return /^HIVE-\d{4}$/.test(normalizeInviteCode(raw));
}

/** Human-friendly due label from YYYY-MM-DD. */
export function formatDueLabel(dueDate: string, todayISO: string = getTodayISO()): string {
  if (dueDate === todayISO) return 'Today';
  if (dueDate === addDaysISO(todayISO, 1)) return 'Tomorrow';
  if (dueDate === addDaysISO(todayISO, -1)) return 'Yesterday (Overdue)';
  if (dueDate < todayISO) return `Overdue · ${dueDate}`;
  return `Due ${dueDate}`;
}
