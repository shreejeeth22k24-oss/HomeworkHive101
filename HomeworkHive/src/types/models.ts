import { UserRole } from './auth';

/** ISO-8601 timestamp string (e.g. "2026-12-31T13:00:00Z"). */
export type ISODateTime = string;

/** ISO calendar date string (e.g. "2026-12-31"). */
export type ISODate = string;

// ---------------------------------------------------------------------------
// 1. Profile
// ---------------------------------------------------------------------------

export interface Profile {
  id: string;
  name: string;
  role: UserRole;
  email?: string;
  avatarUrl?: string;
  avatarEmoji?: string;
  subtitle?: string;
  /** Applicable to student profiles (e.g. "Grade 7"). */
  gradeLevel?: string;
  /** Applicable to student/teacher profiles (e.g. "Room 204"). */
  roomNumber?: string;
  /** Total redeemable points balance (students). */
  rewardPoints?: number;
  /** Preferred color scheme synced with ThemeContext. */
  preferredTheme?: 'system' | 'light' | 'dark';
  createdAt: ISODateTime;
  updatedAt: ISODateTime;
}

// ---------------------------------------------------------------------------
// 2. Parent–Student Link
// ---------------------------------------------------------------------------

export type GuardianRelationship = 'mother' | 'father' | 'guardian' | 'other';

export type LinkStatus = 'pending' | 'active' | 'revoked';

export interface ParentStudentLink {
  id: string;
  parentId: string;
  studentId: string;
  relationship: GuardianRelationship;
  status: LinkStatus;
  inviteCode?: string;
  linkedAt: ISODateTime;
  verifiedAt?: ISODateTime;
  revokedAt?: ISODateTime;
}

// ---------------------------------------------------------------------------
// 3. Subject
// ---------------------------------------------------------------------------

export interface Subject {
  id: string;
  name: string;
  color: string;
  code?: string;
  icon?: string;
  gradeLevel?: string;
  teacherId?: string;
  archived?: boolean;
}

// ---------------------------------------------------------------------------
// 4. Assignment
// ---------------------------------------------------------------------------

export type AssignmentPriority = 'high' | 'medium' | 'low';

export type AssignmentStatus = 'pending' | 'in_progress' | 'completed';

export interface Assignment {
  id: string;
  title: string;
  subject: Subject;
  dueDate: ISODate;
  dueLabel: string;
  priority: AssignmentPriority;
  status: AssignmentStatus;
  notes?: string;
  /** Relational identifiers for offline/backend persistence. */
  subjectId?: string;
  teacherId?: string;
  assignedToIds?: string[];
  /** Reward points awarded on completion. */
  points?: number;
  estimatedMinutes?: number;
  createdAt?: ISODateTime;
  updatedAt?: ISODateTime;
  completedAt?: ISODateTime;
}

// ---------------------------------------------------------------------------
// 5. Subtask
// ---------------------------------------------------------------------------

export interface Subtask {
  id: string;
  assignmentId: string;
  title: string;
  isCompleted: boolean;
  order: number;
  dueDate?: ISODate;
  createdAt: ISODateTime;
  completedAt?: ISODateTime;
}

// ---------------------------------------------------------------------------
// 6. Reward & Reward Redemption
// ---------------------------------------------------------------------------

export type RedemptionStatus = 'pending' | 'approved' | 'rejected' | 'fulfilled';

export interface Reward {
  id: string;
  title: string;
  description?: string;
  costPoints: number;
  icon?: string;
  createdById: string;
  isActive: boolean;
  createdAt: ISODateTime;
}

export interface RewardRedemption {
  id: string;
  rewardId: string;
  studentId: string;
  pointsSpent: number;
  status: RedemptionStatus;
  requestedAt: ISODateTime;
  reviewedById?: string;
  reviewedAt?: ISODateTime;
  fulfilledAt?: ISODateTime;
  note?: string;
}

// ---------------------------------------------------------------------------
// 7. Message & Thread
// ---------------------------------------------------------------------------

export type MessageType = 'text' | 'reminder' | 'praise' | 'status_update';

export interface Message {
  id: string;
  threadId: string;
  senderId: string;
  recipientId: string;
  body: string;
  type: MessageType;
  /** Optional context linking a message to an assignment or student. */
  assignmentId?: string;
  studentId?: string;
  sentAt: ISODateTime;
  readAt?: ISODateTime;
}

export interface MessageThread {
  id: string;
  participantIds: string[];
  studentId?: string;
  subject?: string;
  lastMessagePreview?: string;
  lastMessageAt: ISODateTime;
  unreadCount: number;
}
