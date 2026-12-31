export type AssignmentPriority = 'high' | 'medium' | 'low';

export type AssignmentStatus = 'pending' | 'in_progress' | 'completed';

export interface Subject {
  id: string;
  name: string;
  color: string;
}

export interface Assignment {
  id: string;
  title: string;
  subject: Subject;
  dueDate: string; // ISO date string (YYYY-MM-DD)
  dueLabel: string;
  priority: AssignmentPriority;
  status: AssignmentStatus;
  notes?: string;
}
