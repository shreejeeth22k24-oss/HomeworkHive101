import assert from 'node:assert/strict';
import test from 'node:test';

import {
  applyPointDelta,
  calculateCompletionPointDelta,
  calculateSubtaskProgress,
  canRedeemReward,
  computeAssignmentSummary,
  filterAndSortAssignments,
  formatDueLabel,
  getEffectiveStatus,
  isAssignmentDueToday,
  isAssignmentOverdue,
  isValidInviteCode,
  normalizeInviteCode,
} from '../homeworkLogic.ts';

const TODAY = '2026-12-31';

test('calculateCompletionPointDelta awards and refunds points accurately', () => {
  assert.equal(calculateCompletionPointDelta(false, true, 25), 25);
  assert.equal(calculateCompletionPointDelta(true, false, 25), -25);
  assert.equal(calculateCompletionPointDelta(true, true, 25), 0);
  assert.equal(calculateCompletionPointDelta(false, true, -10), 0);
});

test('applyPointDelta never drops balance below zero', () => {
  assert.equal(applyPointDelta(100, 25), 125);
  assert.equal(applyPointDelta(20, -50), 0);
});

test('canRedeemReward checks threshold strictly', () => {
  assert.equal(canRedeemReward(100, 80), true);
  assert.equal(canRedeemReward(80, 80), true);
  assert.equal(canRedeemReward(79, 80), false);
  assert.equal(canRedeemReward(100, 0), false);
});

test('overdue, due-today, and effective status logic', () => {
  assert.equal(isAssignmentOverdue({ dueDate: '2026-12-30', status: 'pending' }, TODAY), true);
  assert.equal(isAssignmentOverdue({ dueDate: '2026-12-30', status: 'completed' }, TODAY), false);
  assert.equal(isAssignmentDueToday({ dueDate: TODAY, status: 'pending' }, TODAY), true);
  assert.equal(getEffectiveStatus({ dueDate: '2026-12-29', status: 'in_progress' }, TODAY), 'overdue');
  assert.equal(getEffectiveStatus({ dueDate: '2027-01-02', status: 'in_progress' }, TODAY), 'in_progress');
});

test('calculateSubtaskProgress handles empty and partial checklists', () => {
  assert.equal(calculateSubtaskProgress([]), 0);
  assert.equal(
    calculateSubtaskProgress([
      { isCompleted: true },
      { isCompleted: false },
      { isCompleted: true },
    ]),
    67
  );
  assert.equal(calculateSubtaskProgress([{ isCompleted: true }]), 100);
});

test('filterAndSortAssignments filters by subject/status/priority and sorts by due date', () => {
  const math = { id: 'subj-math', name: 'Math', color: '#2563EB' };
  const sci = { id: 'subj-sci', name: 'Science', color: '#7C3AED' };
  const items = [
    { id: '1', title: 'Later', subject: math, subjectId: math.id, dueDate: '2027-01-03', dueLabel: '', priority: 'low', status: 'pending' },
    { id: '2', title: 'Overdue', subject: math, subjectId: math.id, dueDate: '2026-12-30', dueLabel: '', priority: 'high', status: 'pending' },
    { id: '3', title: 'Done', subject: sci, subjectId: sci.id, dueDate: '2026-12-28', dueLabel: '', priority: 'medium', status: 'completed' },
  ];

  assert.deepEqual(
    filterAndSortAssignments(items, { subjectId: math.id, sortByDue: 'asc' }, TODAY).map((a) => a.id),
    ['2', '1']
  );
  assert.deepEqual(
    filterAndSortAssignments(items, { status: 'overdue' }, TODAY).map((a) => a.id),
    ['2']
  );
  const summary = computeAssignmentSummary(items, TODAY);
  assert.equal(summary.overdue, 1);
  assert.equal(summary.completed, 1);
  assert.equal(summary.completionRate, 33);
});

test('invite code normalization and validation', () => {
  assert.equal(normalizeInviteCode(' hive-4821 '), 'HIVE-4821');
  assert.equal(isValidInviteCode('hive-4821'), true);
  assert.equal(isValidInviteCode('BAD-CODE'), false);
  assert.equal(formatDueLabel(TODAY, TODAY), 'Today');
  assert.equal(formatDueLabel('2026-12-30', TODAY), 'Yesterday (Overdue)');
});
