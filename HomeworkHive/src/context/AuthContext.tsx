import React, { createContext, useCallback, useContext, useMemo, useState } from 'react';

import { useAppTheme } from '../theme';
import { User, UserRole } from '../types';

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

interface AuthContextValue {
  user: User | null;
  signInAsRole: (role: UserRole) => void;
  signOut: () => void;
}

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const { setAudience } = useAppTheme();

  const signInAsRole = useCallback(
    (role: UserRole) => {
      setUser(DEMO_USERS[role]);
      setAudience(role === 'student' ? 'student' : 'parent_teacher');
    },
    [setAudience]
  );

  const signOut = useCallback(() => {
    setUser(null);
    setAudience('student');
  }, [setAudience]);

  const value = useMemo<AuthContextValue>(
    () => ({ user, signInAsRole, signOut }),
    [user, signInAsRole, signOut]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth(): AuthContextValue {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used inside AuthProvider');
  }
  return context;
}
