import React, { createContext, useCallback, useContext, useMemo, useState } from 'react';

import { isSupabaseConfigured, supabase } from '../services';
import { useAppTheme } from '../theme';
import { User, UserRole } from '../types';
import { useData } from './DataContext';

export const DEMO_USERS: Record<UserRole, User> = {
  student: {
    id: 'u-student-1',
    name: 'Aarav Patel',
    role: 'student',
    subtitle: 'Grade 7 · Room 204',
  },
  parent: {
    id: 'u-parent-1',
    name: 'Meera Patel',
    role: 'parent',
    subtitle: 'Guardian of Aarav Patel',
  },
  teacher: {
    id: 'u-teacher-1',
    name: 'Mr. Rao',
    role: 'teacher',
    subtitle: 'Mathematics & Science',
  },
};

interface AuthResult {
  ok: boolean;
  error?: string;
}

interface AuthContextValue {
  user: User | null;
  loading: boolean;
  signInAsRole: (role: UserRole) => void;
  signInWithEmail: (email: string, password: string) => Promise<AuthResult>;
  signUpWithEmail: (name: string, email: string, password: string, role: UserRole) => Promise<AuthResult>;
  sendPasswordReset: (email: string) => Promise<AuthResult>;
  signOut: () => void;
}

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(false);
  const { setAudience } = useAppTheme();
  const { ensureProfile, profiles } = useData();

  const applySignedInUser = useCallback(
    (next: User) => {
      setUser(next);
      setAudience(next.role === 'student' ? 'student' : 'parent_teacher');
    },
    [setAudience]
  );

  const signInAsRole = useCallback(
    (role: UserRole) => applySignedInUser(DEMO_USERS[role]),
    [applySignedInUser]
  );

  const signInWithEmail = useCallback(
    async (email: string, password: string): Promise<AuthResult> => {
      setLoading(true);
      try {
        const cleanEmail = email.trim().toLowerCase();
        if (!cleanEmail.includes('@')) return { ok: false, error: 'Please enter a valid email address.' };
        if (password.length < 6) return { ok: false, error: 'Password must be at least 6 characters.' };

        if (isSupabaseConfigured && supabase) {
          const { data, error } = await supabase.auth.signInWithPassword({ email: cleanEmail, password });
          if (error || !data.user) return { ok: false, error: error?.message ?? 'Sign in failed.' };
          const role = ((data.user.user_metadata?.role as UserRole) ?? 'student');
          applySignedInUser({
            id: data.user.id,
            name: (data.user.user_metadata?.name as string) ?? cleanEmail.split('@')[0],
            role,
            subtitle: role === 'student' ? 'Student' : role === 'parent' ? 'Parent' : 'Teacher',
          });
          return { ok: true };
        }

        // Offline demo lookup
        const matched =
          profiles.find((p) => p.email?.toLowerCase() === cleanEmail) ??
          (cleanEmail.includes('parent')
            ? profiles.find((p) => p.role === 'parent')
            : cleanEmail.includes('teacher')
              ? profiles.find((p) => p.role === 'teacher')
              : profiles.find((p) => p.role === 'student'));

        const role = matched?.role ?? 'student';
        applySignedInUser({
          id: matched?.id ?? DEMO_USERS[role].id,
          name: matched?.name ?? DEMO_USERS[role].name,
          role,
          subtitle: matched?.subtitle ?? DEMO_USERS[role].subtitle,
        });
        return { ok: true };
      } finally {
        setLoading(false);
      }
    },
    [applySignedInUser, profiles]
  );

  const signUpWithEmail = useCallback(
    async (name: string, email: string, password: string, role: UserRole): Promise<AuthResult> => {
      setLoading(true);
      try {
        const cleanName = name.trim();
        const cleanEmail = email.trim().toLowerCase();
        if (cleanName.length < 2) return { ok: false, error: 'Please enter your full name.' };
        if (!cleanEmail.includes('@')) return { ok: false, error: 'Please enter a valid email address.' };
        if (password.length < 6) return { ok: false, error: 'Password must be at least 6 characters.' };

        if (isSupabaseConfigured && supabase) {
          const { data, error } = await supabase.auth.signUp({
            email: cleanEmail,
            password,
            options: { data: { name: cleanName, role } },
          });
          if (error) return { ok: false, error: error.message };
          const id = data.user?.id ?? `u-${Date.now()}`;
          applySignedInUser({ id, name: cleanName, role, subtitle: cleanEmail });
          return { ok: true };
        }

        const id = `u-${role}-${Date.now()}`;
        const nowISO = new Date().toISOString();
        ensureProfile({
          id,
          name: cleanName,
          role,
          email: cleanEmail,
          subtitle: role === 'student' ? 'New Student' : role === 'parent' ? 'Parent Account' : 'Teacher Account',
          rewardPoints: role === 'student' ? 20 : 0,
          streakDays: role === 'student' ? 1 : 0,
          inviteCode: role === 'student' ? `HIVE-${String(Math.floor(1000 + Math.random() * 9000))}` : undefined,
          createdAt: nowISO,
          updatedAt: nowISO,
        });
        applySignedInUser({ id, name: cleanName, role, subtitle: cleanEmail });
        return { ok: true };
      } finally {
        setLoading(false);
      }
    },
    [applySignedInUser, ensureProfile]
  );

  const sendPasswordReset = useCallback(async (email: string): Promise<AuthResult> => {
    setLoading(true);
    try {
      const cleanEmail = email.trim().toLowerCase();
      if (!cleanEmail.includes('@')) return { ok: false, error: 'Please enter a valid email address.' };
      if (isSupabaseConfigured && supabase) {
        const { error } = await supabase.auth.resetPasswordForEmail(cleanEmail);
        if (error) return { ok: false, error: error.message };
      }
      return { ok: true };
    } finally {
      setLoading(false);
    }
  }, []);

  const signOut = useCallback(() => {
    if (isSupabaseConfigured && supabase) {
      void supabase.auth.signOut();
    }
    setUser(null);
    setAudience('student');
  }, [setAudience]);

  const value = useMemo<AuthContextValue>(
    () => ({ user, loading, signInAsRole, signInWithEmail, signUpWithEmail, sendPasswordReset, signOut }),
    [user, loading, signInAsRole, signInWithEmail, signUpWithEmail, sendPasswordReset, signOut]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth(): AuthContextValue {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used inside AuthProvider');
  return context;
}
