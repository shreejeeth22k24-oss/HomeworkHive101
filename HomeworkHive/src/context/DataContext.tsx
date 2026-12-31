import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';

import { createSeedSnapshot, HomeworkHiveSnapshot, SeedProfile } from '../data/seedData';
import {
  isSupabaseConfigured,
  loadSnapshot,
  notifyNewTeacherMessage,
  notifyRewardApproved,
  saveSnapshot,
  supabase,
} from '../services';
import {
  Assignment,
  AssignmentPriority,
  Message,
  MessageType,
  RedemptionStatus,
  Reward,
  RewardRedemption,
  Subject,
  Subtask,
  UserRole,
} from '../types';
import {
  applyPointDelta,
  calculateCompletionPointDelta,
  formatDueLabel,
  isValidInviteCode,
  normalizeInviteCode,
  SUBTASK_POINTS,
} from '../utils/homeworkLogic';

interface AssignmentDraft {
  title: string;
  subjectId: string;
  dueDate: string;
  priority: AssignmentPriority;
  notes?: string;
  points: number;
}

interface DataContextValue {
  ready: boolean;
  profiles: SeedProfile[];
  subjects: Subject[];
  assignments: Assignment[];
  subtasks: Subtask[];
  rewards: Reward[];
  redemptions: RewardRedemption[];
  messages: Message[];
  links: HomeworkHiveSnapshot['links'];
  celebration: string | null;
  dismissCelebration: () => void;

  // Helpers
  getStudentProfile: (studentId: string) => SeedProfile | undefined;
  getLinkedStudents: (parentId: string) => SeedProfile[];
  getSubtasksForAssignment: (assignmentId: string) => Subtask[];

  // Actions
  ensureProfile: (profile: SeedProfile) => void;
  toggleAssignmentComplete: (assignmentId: string) => void;
  saveAssignment: (draft: AssignmentDraft, existingId?: string, teacherId?: string) => Assignment;
  addSubtask: (assignmentId: string, title: string) => void;
  toggleSubtask: (subtaskId: string) => void;
  moveSubtask: (subtaskId: string, direction: 'up' | 'down') => void;
  deleteSubtask: (subtaskId: string) => void;
  linkParentToStudent: (parentId: string, rawCode: string) => { ok: boolean; message: string };
  requestRewardRedemption: (rewardId: string, studentId: string, note?: string) => { ok: boolean; message: string };
  saveReward: (title: string, costPoints: number, createdById: string, description?: string, existingId?: string) => void;
  reviewRedemption: (redemptionId: string, status: Extract<RedemptionStatus, 'approved' | 'rejected'>, reviewerId: string) => void;
  sendMessage: (
    senderId: string,
    recipientId: string,
    body: string,
    type?: MessageType,
    assignmentId?: string,
    studentId?: string
  ) => void;
}

const DataContext = createContext<DataContextValue | null>(null);

export function DataProvider({ children }: { children: React.ReactNode }) {
  const [snapshot, setSnapshot] = useState<HomeworkHiveSnapshot>(createSeedSnapshot);
  const [ready, setReady] = useState(false);
  const [celebration, setCelebration] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    loadSnapshot().then((loaded) => {
      if (active) {
        setSnapshot(loaded);
        setReady(true);
      }
    });
    return () => {
      active = false;
    };
  }, []);

  // Optional Supabase Realtime subscription for parent-teacher messages
  useEffect(() => {
    if (!isSupabaseConfigured || !supabase) return;
    const channel = supabase
      .channel('homeworkhive-messages')
      .on(
        'postgres_changes',
        { event: 'INSERT', schema: 'public', table: 'messages' },
        (payload) => {
          const row = payload.new as {
            id: string;
            thread_id: string;
            sender_id: string;
            recipient_id: string;
            body: string;
            type: MessageType;
            assignment_id?: string;
            student_id?: string;
            sent_at: string;
          };
          setSnapshot((prev) => {
            if (prev.messages.some((m) => m.id === row.id)) return prev;
            const next: HomeworkHiveSnapshot = {
              ...prev,
              messages: [
                ...prev.messages,
                {
                  id: row.id,
                  threadId: row.thread_id,
                  senderId: row.sender_id,
                  recipientId: row.recipient_id,
                  body: row.body,
                  type: row.type,
                  assignmentId: row.assignment_id,
                  studentId: row.student_id,
                  sentAt: row.sent_at,
                },
              ],
            };
            void saveSnapshot(next);
            return next;
          });
        }
      )
      .subscribe();

    return () => {
      void supabase?.removeChannel(channel);
    };
  }, []);

  const updateSnapshot = useCallback((updater: (prev: HomeworkHiveSnapshot) => HomeworkHiveSnapshot) => {
    setSnapshot((prev) => {
      const next = { ...updater(prev), lastSyncedAt: new Date().toISOString() };
      void saveSnapshot(next);
      return next;
    });
  }, []);

  const dismissCelebration = useCallback(() => setCelebration(null), []);

  const ensureProfile = useCallback(
    (profile: SeedProfile) => {
      updateSnapshot((prev) => {
        if (prev.profiles.some((p) => p.id === profile.id)) return prev;
        return { ...prev, profiles: [...prev.profiles, profile] };
      });
    },
    [updateSnapshot]
  );

  const toggleAssignmentComplete = useCallback(
    (assignmentId: string) => {
      let toastMessage: string | null = null;
      updateSnapshot((prev) => {
        const target = prev.assignments.find((a) => a.id === assignmentId);
        if (!target) return prev;
        const wasDone = target.status === 'completed';
        const nowDone = !wasDone;
        const delta = calculateCompletionPointDelta(wasDone, nowDone, target.points ?? 10);
        if (nowDone) {
          toastMessage = `Awesome job! +${target.points ?? 10} stars earned`;
        }
        const studentId = target.assignedToIds?.[0] ?? 'u-student-1';

        return {
          ...prev,
          assignments: prev.assignments.map((a) =>
            a.id === assignmentId
              ? {
                  ...a,
                  status: nowDone ? 'completed' : 'pending',
                  completedAt: nowDone ? new Date().toISOString() : undefined,
                  dueLabel: nowDone ? 'Submitted' : formatDueLabel(a.dueDate),
                }
              : a
          ),
          profiles: prev.profiles.map((p) =>
            p.id === studentId && p.role === 'student'
              ? {
                  ...p,
                  rewardPoints: applyPointDelta(p.rewardPoints ?? 0, delta),
                  streakDays: nowDone ? (p.streakDays ?? 0) + 1 : p.streakDays,
                }
              : p
          ),
        };
      });
      if (toastMessage) setCelebration(toastMessage);
    },
    [updateSnapshot]
  );

  const saveAssignment = useCallback(
    (draft: AssignmentDraft, existingId?: string, teacherId?: string): Assignment => {
      const subject =
        snapshot.subjects.find((s) => s.id === draft.subjectId) ?? snapshot.subjects[0];
      const nowISO = new Date().toISOString();
      const studentIds = snapshot.profiles.filter((p) => p.role === 'student').map((p) => p.id);

      const saved: Assignment = {
        id: existingId ?? `hw-${Date.now()}`,
        title: draft.title.trim(),
        subject,
        subjectId: subject.id,
        teacherId: teacherId ?? subject.teacherId ?? 'u-teacher-1',
        assignedToIds: studentIds.length > 0 ? studentIds : ['u-student-1'],
        dueDate: draft.dueDate,
        dueLabel: formatDueLabel(draft.dueDate),
        priority: draft.priority,
        status: 'pending',
        notes: draft.notes?.trim() || undefined,
        points: Math.max(0, draft.points),
        createdAt: nowISO,
        updatedAt: nowISO,
      };

      updateSnapshot((prev) => {
        if (existingId) {
          return {
            ...prev,
            assignments: prev.assignments.map((a) =>
              a.id === existingId ? { ...a, ...saved, status: a.status, createdAt: a.createdAt } : a
            ),
          };
        }
        return { ...prev, assignments: [saved, ...prev.assignments] };
      });
      return saved;
    },
    [snapshot.profiles, snapshot.subjects, updateSnapshot]
  );

  const addSubtask = useCallback(
    (assignmentId: string, title: string) => {
      const clean = title.trim();
      if (!clean) return;
      updateSnapshot((prev) => {
        const order = prev.subtasks.filter((s) => s.assignmentId === assignmentId).length;
        const next: Subtask = {
          id: `st-${Date.now()}`,
          assignmentId,
          title: clean,
          isCompleted: false,
          order,
          createdAt: new Date().toISOString(),
        };
        return { ...prev, subtasks: [...prev.subtasks, next] };
      });
    },
    [updateSnapshot]
  );

  const toggleSubtask = useCallback(
    (subtaskId: string) => {
      let toastMessage: string | null = null;
      updateSnapshot((prev) => {
        const target = prev.subtasks.find((s) => s.id === subtaskId);
        if (!target) return prev;
        const nowDone = !target.isCompleted;
        const delta = calculateCompletionPointDelta(target.isCompleted, nowDone, SUBTASK_POINTS);
        if (nowDone) toastMessage = `Step done! +${SUBTASK_POINTS} stars`;

        const assignment = prev.assignments.find((a) => a.id === target.assignmentId);
        const studentId = assignment?.assignedToIds?.[0] ?? 'u-student-1';

        return {
          ...prev,
          subtasks: prev.subtasks.map((s) =>
            s.id === subtaskId
              ? { ...s, isCompleted: nowDone, completedAt: nowDone ? new Date().toISOString() : undefined }
              : s
          ),
          assignments: prev.assignments.map((a) =>
            a.id === target.assignmentId && a.status === 'pending' && nowDone
              ? { ...a, status: 'in_progress' }
              : a
          ),
          profiles: prev.profiles.map((p) =>
            p.id === studentId && p.role === 'student'
              ? { ...p, rewardPoints: applyPointDelta(p.rewardPoints ?? 0, delta) }
              : p
          ),
        };
      });
      if (toastMessage) setCelebration(toastMessage);
    },
    [updateSnapshot]
  );

  const moveSubtask = useCallback(
    (subtaskId: string, direction: 'up' | 'down') => {
      updateSnapshot((prev) => {
        const target = prev.subtasks.find((s) => s.id === subtaskId);
        if (!target) return prev;
        const siblings = prev.subtasks
          .filter((s) => s.assignmentId === target.assignmentId)
          .sort((a, b) => a.order - b.order);
        const idx = siblings.findIndex((s) => s.id === subtaskId);
        const swapIdx = direction === 'up' ? idx - 1 : idx + 1;
        if (idx < 0 || swapIdx < 0 || swapIdx >= siblings.length) return prev;

        const reordered = [...siblings];
        [reordered[idx], reordered[swapIdx]] = [reordered[swapIdx], reordered[idx]];
        const orderMap = new Map(reordered.map((s, i) => [s.id, i]));

        return {
          ...prev,
          subtasks: prev.subtasks.map((s) =>
            orderMap.has(s.id) ? { ...s, order: orderMap.get(s.id) as number } : s
          ),
        };
      });
    },
    [updateSnapshot]
  );

  const deleteSubtask = useCallback(
    (subtaskId: string) => {
      updateSnapshot((prev) => ({
        ...prev,
        subtasks: prev.subtasks.filter((s) => s.id !== subtaskId),
      }));
    },
    [updateSnapshot]
  );

  const linkParentToStudent = useCallback(
    (parentId: string, rawCode: string) => {
      const code = normalizeInviteCode(rawCode);
      if (!isValidInviteCode(code)) {
        return { ok: false, message: 'Enter a valid code in the format HIVE-1234.' };
      }
      const student = snapshot.profiles.find((p) => p.role === 'student' && p.inviteCode === code);
      if (!student) {
        return { ok: false, message: `No student found with invite code ${code}. (Demo: HIVE-4821)` };
      }
      const exists = snapshot.links.some(
        (l) => l.parentId === parentId && l.studentId === student.id && l.status === 'active'
      );
      if (exists) {
        return { ok: true, message: `${student.name} is already linked to your account.` };
      }
      updateSnapshot((prev) => ({
        ...prev,
        links: [
          ...prev.links,
          {
            id: `link-${Date.now()}`,
            parentId,
            studentId: student.id,
            relationship: 'guardian',
            status: 'active',
            inviteCode: code,
            linkedAt: new Date().toISOString(),
            verifiedAt: new Date().toISOString(),
          },
        ],
      }));
      return { ok: true, message: `Linked to ${student.name}!` };
    },
    [snapshot.links, snapshot.profiles, updateSnapshot]
  );

  const requestRewardRedemption = useCallback(
    (rewardId: string, studentId: string, note?: string) => {
      const reward = snapshot.rewards.find((r) => r.id === rewardId);
      const student = snapshot.profiles.find((p) => p.id === studentId);
      if (!reward || !student) return { ok: false, message: 'Reward not found.' };
      if ((student.rewardPoints ?? 0) < reward.costPoints) {
        return { ok: false, message: `You need ${reward.costPoints} stars to unlock this reward.` };
      }
      updateSnapshot((prev) => ({
        ...prev,
        redemptions: [
          {
            id: `red-${Date.now()}`,
            rewardId,
            studentId,
            pointsSpent: reward.costPoints,
            status: 'pending',
            requestedAt: new Date().toISOString(),
            note,
          },
          ...prev.redemptions,
        ],
      }));
      setCelebration(`Requested "${reward.title}"!`);
      return { ok: true, message: 'Sent to your parent for approval.' };
    },
    [snapshot.profiles, snapshot.rewards, updateSnapshot]
  );

  const saveReward = useCallback(
    (title: string, costPoints: number, createdById: string, description?: string, existingId?: string) => {
      const cleanTitle = title.trim();
      if (!cleanTitle) return;
      updateSnapshot((prev) => {
        if (existingId) {
          return {
            ...prev,
            rewards: prev.rewards.map((r) =>
              r.id === existingId ? { ...r, title: cleanTitle, costPoints, description } : r
            ),
          };
        }
        return {
          ...prev,
          rewards: [
            {
              id: `rw-${Date.now()}`,
              title: cleanTitle,
              costPoints: Math.max(10, costPoints),
              description: description?.trim() || undefined,
              icon: 'gift-outline',
              createdById,
              isActive: true,
              createdAt: new Date().toISOString(),
            },
            ...prev.rewards,
          ],
        };
      });
    },
    [updateSnapshot]
  );

  const reviewRedemption = useCallback(
    (
      redemptionId: string,
      status: Extract<RedemptionStatus, 'approved' | 'rejected'>,
      reviewerId: string
    ) => {
      const target = snapshot.redemptions.find((r) => r.id === redemptionId);
      const reward = snapshot.rewards.find((r) => r.id === target?.rewardId);
      if (!target) return;
      updateSnapshot((prev) => ({
        ...prev,
        redemptions: prev.redemptions.map((r) =>
          r.id === redemptionId
            ? { ...r, status, reviewedById: reviewerId, reviewedAt: new Date().toISOString() }
            : r
        ),
        profiles:
          status === 'approved'
            ? prev.profiles.map((p) =>
                p.id === target.studentId
                  ? { ...p, rewardPoints: applyPointDelta(p.rewardPoints ?? 0, -target.pointsSpent) }
                  : p
              )
            : prev.profiles,
      }));
      if (status === 'approved' && reward) {
        void notifyRewardApproved(reward.title);
      }
    },
    [snapshot.redemptions, snapshot.rewards, updateSnapshot]
  );

  const sendMessage = useCallback(
    (
      senderId: string,
      recipientId: string,
      body: string,
      type: MessageType = 'text',
      assignmentId?: string,
      studentId?: string
    ) => {
      const clean = body.trim();
      if (!clean) return;
      const msg: Message = {
        id: `msg-${Date.now()}`,
        threadId: 'thread-meera-rao',
        senderId,
        recipientId,
        body: clean,
        type,
        assignmentId,
        studentId: studentId ?? 'u-student-1',
        sentAt: new Date().toISOString(),
      };
      updateSnapshot((prev) => ({ ...prev, messages: [...prev.messages, msg] }));
      const sender = snapshot.profiles.find((p) => p.id === senderId);
      if (sender?.role === 'teacher') {
        void notifyNewTeacherMessage(sender.name);
      }
    },
    [snapshot.profiles, updateSnapshot]
  );

  const getStudentProfile = useCallback(
    (studentId: string) => snapshot.profiles.find((p) => p.id === studentId),
    [snapshot.profiles]
  );

  const getLinkedStudents = useCallback(
    (parentId: string) => {
      const ids = snapshot.links
        .filter((l) => l.parentId === parentId && l.status === 'active')
        .map((l) => l.studentId);
      const matched = snapshot.profiles.filter((p) => ids.includes(p.id));
      return matched.length > 0
        ? matched
        : snapshot.profiles.filter((p) => p.role === ('student' as UserRole));
    },
    [snapshot.links, snapshot.profiles]
  );

  const getSubtasksForAssignment = useCallback(
    (assignmentId: string) =>
      snapshot.subtasks
        .filter((s) => s.assignmentId === assignmentId)
        .sort((a, b) => a.order - b.order),
    [snapshot.subtasks]
  );

  const value = useMemo<DataContextValue>(
    () => ({
      ready,
      profiles: snapshot.profiles,
      subjects: snapshot.subjects,
      assignments: snapshot.assignments,
      subtasks: snapshot.subtasks,
      rewards: snapshot.rewards,
      redemptions: snapshot.redemptions,
      messages: snapshot.messages,
      links: snapshot.links,
      celebration,
      dismissCelebration,
      getStudentProfile,
      getLinkedStudents,
      getSubtasksForAssignment,
      ensureProfile,
      toggleAssignmentComplete,
      saveAssignment,
      addSubtask,
      toggleSubtask,
      moveSubtask,
      deleteSubtask,
      linkParentToStudent,
      requestRewardRedemption,
      saveReward,
      reviewRedemption,
      sendMessage,
    }),
    [
      ready,
      snapshot,
      celebration,
      dismissCelebration,
      getStudentProfile,
      getLinkedStudents,
      getSubtasksForAssignment,
      ensureProfile,
      toggleAssignmentComplete,
      saveAssignment,
      addSubtask,
      toggleSubtask,
      moveSubtask,
      deleteSubtask,
      linkParentToStudent,
      requestRewardRedemption,
      saveReward,
      reviewRedemption,
      sendMessage,
    ]
  );

  return <DataContext.Provider value={value}>{children}</DataContext.Provider>;
}

export function useData(): DataContextValue {
  const ctx = useContext(DataContext);
  if (!ctx) throw new Error('useData must be used inside DataProvider');
  return ctx;
}
