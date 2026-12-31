import {
  Assignment,
  Message,
  ParentStudentLink,
  Profile,
  Reward,
  RewardRedemption,
  Subject,
  Subtask,
} from '../types';
import { addDaysISO, getTodayISO } from '../utils/homeworkLogic';

const today = getTodayISO();
const nowISO = new Date().toISOString();

export interface SeedProfile extends Profile {
  inviteCode?: string;
  streakDays?: number;
}

export interface HomeworkHiveSnapshot {
  profiles: SeedProfile[];
  links: ParentStudentLink[];
  subjects: Subject[];
  assignments: Assignment[];
  subtasks: Subtask[];
  rewards: Reward[];
  redemptions: RewardRedemption[];
  messages: Message[];
  /** Passwords are kept only as local demo lookup metadata in offline mode. */
  lastSyncedAt: string;
}

export function createSeedSnapshot(): HomeworkHiveSnapshot {
  const subjects: Subject[] = [
    { id: 'subj-math', name: 'Mathematics', color: '#2563EB', code: 'MATH-7', icon: 'calculator-outline', gradeLevel: 'Grade 7', teacherId: 'u-teacher-1' },
    { id: 'subj-phy', name: 'Physics', color: '#7C3AED', code: 'PHYS-7', icon: 'flask-outline', gradeLevel: 'Grade 7', teacherId: 'u-teacher-1' },
    { id: 'subj-lit', name: 'Literature', color: '#059669', code: 'LIT-7', icon: 'book-outline', gradeLevel: 'Grade 7', teacherId: 'u-teacher-1' },
    { id: 'subj-cs', name: 'Computer Science', color: '#D97706', code: 'CS-7', icon: 'code-slash-outline', gradeLevel: 'Grade 7', teacherId: 'u-teacher-1' },
  ];

  const profiles: SeedProfile[] = [
    {
      id: 'u-student-1',
      name: 'Aarav Patel',
      role: 'student',
      email: 'student@homeworkhive.app',
      avatarEmoji: '🐝',
      subtitle: 'Grade 7 · Room 204',
      gradeLevel: 'Grade 7',
      roomNumber: 'Room 204',
      rewardPoints: 140,
      streakDays: 5,
      inviteCode: 'HIVE-4821',
      preferredTheme: 'system',
      createdAt: nowISO,
      updatedAt: nowISO,
    },
    {
      id: 'u-parent-1',
      name: 'Meera Patel',
      role: 'parent',
      email: 'parent@homeworkhive.app',
      avatarEmoji: '🌟',
      subtitle: 'Guardian of Aarav Patel',
      preferredTheme: 'system',
      createdAt: nowISO,
      updatedAt: nowISO,
    },
    {
      id: 'u-teacher-1',
      name: 'Mr. Rao',
      role: 'teacher',
      email: 'teacher@homeworkhive.app',
      avatarEmoji: '📚',
      subtitle: 'Mathematics & Science',
      roomNumber: 'Room 204',
      preferredTheme: 'system',
      createdAt: nowISO,
      updatedAt: nowISO,
    },
  ];

  const links: ParentStudentLink[] = [
    {
      id: 'link-1',
      parentId: 'u-parent-1',
      studentId: 'u-student-1',
      relationship: 'mother',
      status: 'active',
      inviteCode: 'HIVE-4821',
      linkedAt: nowISO,
      verifiedAt: nowISO,
    },
  ];

  const assignments: Assignment[] = [
    {
      id: 'hw-1',
      title: 'Quadratic Equations Worksheet',
      subject: subjects[0],
      subjectId: subjects[0].id,
      teacherId: 'u-teacher-1',
      assignedToIds: ['u-student-1'],
      dueDate: today,
      dueLabel: 'Today · 5:00 PM',
      priority: 'high',
      status: 'pending',
      notes: 'Complete problems 1–15 and show full working.',
      points: 25,
      estimatedMinutes: 40,
      createdAt: nowISO,
      updatedAt: nowISO,
    },
    {
      id: 'hw-2',
      title: 'Solar Oven Science Project',
      subject: subjects[1],
      subjectId: subjects[1].id,
      teacherId: 'u-teacher-1',
      assignedToIds: ['u-student-1'],
      dueDate: addDaysISO(today, 2),
      dueLabel: 'In 2 days',
      priority: 'high',
      status: 'in_progress',
      notes: 'Multi-step project. Record temperature every 5 minutes in direct sun.',
      points: 60,
      estimatedMinutes: 120,
      createdAt: nowISO,
      updatedAt: nowISO,
    },
    {
      id: 'hw-3',
      title: 'Fractions Warm-Up Drill',
      subject: subjects[0],
      subjectId: subjects[0].id,
      teacherId: 'u-teacher-1',
      assignedToIds: ['u-student-1'],
      dueDate: addDaysISO(today, -1),
      dueLabel: 'Yesterday (Overdue)',
      priority: 'high',
      status: 'pending',
      notes: 'Quick 10-question refresher before Friday’s quiz.',
      points: 15,
      estimatedMinutes: 20,
      createdAt: nowISO,
      updatedAt: nowISO,
    },
    {
      id: 'hw-4',
      title: 'Book Report & Poster Project',
      subject: subjects[2],
      subjectId: subjects[2].id,
      teacherId: 'u-teacher-1',
      assignedToIds: ['u-student-1'],
      dueDate: addDaysISO(today, 4),
      dueLabel: 'In 4 days',
      priority: 'medium',
      status: 'in_progress',
      notes: 'Multi-step project: read chapter, write summary, sketch poster.',
      points: 50,
      estimatedMinutes: 90,
      createdAt: nowISO,
      updatedAt: nowISO,
    },
    {
      id: 'hw-5',
      title: 'Binary Numbers Practice',
      subject: subjects[3],
      subjectId: subjects[3].id,
      teacherId: 'u-teacher-1',
      assignedToIds: ['u-student-1'],
      dueDate: addDaysISO(today, 1),
      dueLabel: 'Tomorrow · 9:00 AM',
      priority: 'medium',
      status: 'pending',
      notes: 'Convert 8 decimal numbers into 8-bit binary.',
      points: 20,
      estimatedMinutes: 25,
      createdAt: nowISO,
      updatedAt: nowISO,
    },
    {
      id: 'hw-6',
      title: 'SQL Normalization Quiz Prep',
      subject: subjects[3],
      subjectId: subjects[3].id,
      teacherId: 'u-teacher-1',
      assignedToIds: ['u-student-1'],
      dueDate: addDaysISO(today, -2),
      dueLabel: 'Submitted',
      priority: 'low',
      status: 'completed',
      notes: 'Reviewed 1NF, 2NF, and 3NF examples.',
      points: 30,
      estimatedMinutes: 35,
      createdAt: nowISO,
      updatedAt: nowISO,
      completedAt: nowISO,
    },
  ];

  const subtasks: Subtask[] = [
    { id: 'st-1', assignmentId: 'hw-2', title: 'Gather cardboard box & foil', isCompleted: true, order: 0, createdAt: nowISO, completedAt: nowISO },
    { id: 'st-2', assignmentId: 'hw-2', title: 'Line reflector panel neatly', isCompleted: true, order: 1, createdAt: nowISO, completedAt: nowISO },
    { id: 'st-3', assignmentId: 'hw-2', title: 'Run 20-minute sunlight test', isCompleted: false, order: 2, createdAt: nowISO },
    { id: 'st-4', assignmentId: 'hw-2', title: 'Plot temperature graph', isCompleted: false, order: 3, createdAt: nowISO },
    { id: 'st-5', assignmentId: 'hw-4', title: 'Finish reading Chapter 4', isCompleted: true, order: 0, createdAt: nowISO, completedAt: nowISO },
    { id: 'st-6', assignmentId: 'hw-4', title: 'Write 150-word summary', isCompleted: false, order: 1, createdAt: nowISO },
    { id: 'st-7', assignmentId: 'hw-4', title: 'Sketch poster layout', isCompleted: false, order: 2, createdAt: nowISO },
  ];

  const rewards: Reward[] = [
    { id: 'rw-1', title: '30 min Extra Gaming', description: 'Valid Friday evening or weekend', costPoints: 80, icon: 'game-controller-outline', createdById: 'u-parent-1', isActive: true, createdAt: nowISO },
    { id: 'rw-2', title: 'Pick Family Movie Night', description: 'Choose the Saturday movie', costPoints: 120, icon: 'film-outline', createdById: 'u-parent-1', isActive: true, createdAt: nowISO },
    { id: 'rw-3', title: 'Ice Cream Treat', description: 'Trip to the neighborhood shop', costPoints: 150, icon: 'ice-cream-outline', createdById: 'u-parent-1', isActive: true, createdAt: nowISO },
  ];

  const redemptions: RewardRedemption[] = [
    { id: 'red-1', rewardId: 'rw-1', studentId: 'u-student-1', pointsSpent: 80, status: 'pending', requestedAt: nowISO, note: 'Finished my math warm-up!' },
  ];

  const messages: Message[] = [
    {
      id: 'msg-1',
      threadId: 'thread-meera-rao',
      senderId: 'u-teacher-1',
      recipientId: 'u-parent-1',
      body: 'Hi Meera! Just a gentle heads-up that Aarav still has the Fractions Warm-Up Drill pending from yesterday.',
      type: 'reminder',
      assignmentId: 'hw-3',
      studentId: 'u-student-1',
      sentAt: nowISO,
    },
    {
      id: 'msg-2',
      threadId: 'thread-meera-rao',
      senderId: 'u-parent-1',
      recipientId: 'u-teacher-1',
      body: 'Thanks Mr. Rao! We will sit together right after dinner and wrap it up tonight.',
      type: 'text',
      assignmentId: 'hw-3',
      studentId: 'u-student-1',
      sentAt: nowISO,
    },
  ];

  return {
    profiles,
    links,
    subjects,
    assignments,
    subtasks,
    rewards,
    redemptions,
    messages,
    lastSyncedAt: nowISO,
  };
}
