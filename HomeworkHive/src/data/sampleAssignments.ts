import { Assignment } from '../types';

export const SAMPLE_ASSIGNMENTS: Assignment[] = [
  {
    id: 'hw-1',
    title: 'Quadratic Equations Worksheet',
    subject: { id: 'math', name: 'Mathematics', color: '#2563EB' },
    dueDate: '2026-12-31',
    dueLabel: 'Today · 5:00 PM',
    priority: 'high',
    status: 'pending',
    notes: 'Complete problems 1–15 and show full working.',
  },
  {
    id: 'hw-2',
    title: 'Lab Report: Ohm’s Law',
    subject: { id: 'phy', name: 'Physics', color: '#7C3AED' },
    dueDate: '2027-01-01',
    dueLabel: 'Tomorrow · 9:00 AM',
    priority: 'high',
    status: 'in_progress',
    notes: 'Include voltage vs. current graph and error analysis.',
  },
  {
    id: 'hw-3',
    title: 'Read Chapter 4 & Summarize',
    subject: { id: 'eng', name: 'Literature', color: '#059669' },
    dueDate: '2027-01-02',
    dueLabel: 'Fri, Jan 2',
    priority: 'medium',
    status: 'pending',
    notes: 'Write 150 words on the main theme.',
  },
  {
    id: 'hw-4',
    title: 'SQL Normalization Quiz Prep',
    subject: { id: 'cs', name: 'Computer Science', color: '#D97706' },
    dueDate: '2026-12-30',
    dueLabel: 'Submitted',
    priority: 'low',
    status: 'completed',
  },
];
