import React, { createContext, useContext, useMemo, useState } from 'react';
import { useColorScheme } from 'react-native';

import { AppColors, AudienceMode, getPalette } from './colors';
import {
  AppRadius,
  getRadius,
  hitSlop,
  shadows,
  spacing,
  tapTargets,
} from './spacing';
import { AppTypography, getTypography } from './typography';

export type ThemeMode = 'system' | 'light' | 'dark';

interface ThemeContextValue {
  /** Color scheme preference ('system' | 'light' | 'dark'). */
  mode: ThemeMode;
  setMode: (mode: ThemeMode) => void;
  /** Visual preset ('student' for kids | 'parent_teacher' for scannable review). */
  audience: AudienceMode;
  setAudience: (audience: AudienceMode) => void;
  isDark: boolean;
  /** Recommended primary control height (56dp for kids, 48dp for parents/teachers). */
  primaryTapHeight: number;
  colors: AppColors;
  spacing: typeof spacing;
  radius: AppRadius;
  typography: AppTypography;
  tapTargets: typeof tapTargets;
  hitSlop: typeof hitSlop;
  shadows: typeof shadows;
}

const ThemeContext = createContext<ThemeContextValue | null>(null);

export interface ThemeProviderProps {
  children: React.ReactNode;
  initialAudience?: AudienceMode;
  initialMode?: ThemeMode;
}

export function ThemeProvider({
  children,
  initialAudience = 'student',
  initialMode = 'system',
}: ThemeProviderProps) {
  const systemScheme = useColorScheme();
  const [mode, setMode] = useState<ThemeMode>(initialMode);
  const [audience, setAudience] = useState<AudienceMode>(initialAudience);

  const value = useMemo<ThemeContextValue>(() => {
    const isDark = mode === 'dark' || (mode === 'system' && systemScheme === 'dark');
    return {
      mode,
      setMode,
      audience,
      setAudience,
      isDark,
      primaryTapHeight: audience === 'student' ? tapTargets.primaryButton : tapTargets.minimum,
      colors: getPalette(audience, isDark),
      spacing,
      radius: getRadius(audience),
      typography: getTypography(audience),
      tapTargets,
      hitSlop,
      shadows,
    };
  }, [mode, audience, systemScheme]);

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useAppTheme(): ThemeContextValue {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useAppTheme must be used inside ThemeProvider');
  }
  return context;
}
