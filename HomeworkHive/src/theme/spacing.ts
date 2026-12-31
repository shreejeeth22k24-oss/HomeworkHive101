import { ViewStyle } from 'react-native';

import { AudienceMode } from './colors';
export { typography, studentTypography, parentTeacherTypography, getTypography } from './typography';
export type { AppTypography } from './typography';

/** 4pt base grid spacing scale. */
export const spacing = {
  xxs: 2,
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  xxl: 24,
  xxxl: 32,
} as const;

/** Friendly rounded radii for students; crisper corners for parents/teachers. */
export const studentRadius = {
  sm: 10,
  md: 14,
  lg: 20,
  xl: 24,
  pill: 999,
} as const;

export const parentTeacherRadius = {
  sm: 6,
  md: 10,
  lg: 14,
  xl: 18,
  pill: 999,
} as const;

export const radius = studentRadius;

export type AppRadius = {
  readonly sm: number;
  readonly md: number;
  readonly lg: number;
  readonly xl: number;
  readonly pill: number;
};

export function getRadius(audience: AudienceMode): AppRadius {
  return audience === 'parent_teacher' ? parentTeacherRadius : studentRadius;
}

/**
 * Accessible touch-target sizes (dp).
 * - Standard WCAG / Android minimum is 48dp.
 * - Kid-friendly controls target 56–60dp so younger users tap accurately.
 */
export const tapTargets = {
  minimum: 48,
  iconButton: 48,
  chip: 48,
  listRow: 56,
  primaryButton: 56,
  kidFriendly: 60,
  tabBarHeight: 68,
} as const;

/** Extra invisible padding around smaller icons/controls to meet 48dp minimum. */
export const hitSlop = {
  sm: { top: 8, bottom: 8, left: 8, right: 8 },
  md: { top: 12, bottom: 12, left: 12, right: 12 },
  lg: { top: 16, bottom: 16, left: 16, right: 16 },
} as const;

/** Subtle elevation tokens (flat borders in dark mode, light lift in light mode). */
export const shadows: Record<'none' | 'card' | 'floating', ViewStyle> = {
  none: {},
  card: {
    shadowColor: '#0F172A',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 2,
  },
  floating: {
    shadowColor: '#0F172A',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.12,
    shadowRadius: 16,
    elevation: 6,
  },
};
