import { TextStyle } from 'react-native';

import { AudienceMode } from './colors';

export interface AppTypography {
  display: TextStyle;
  title: TextStyle;
  heading: TextStyle;
  subheading: TextStyle;
  body: TextStyle;
  bodyMedium: TextStyle;
  caption: TextStyle;
  label: TextStyle;
  button: TextStyle;
  badge: TextStyle;
}

/**
 * Student typography — Slightly larger base sizes and generous line heights
 * (1.35x–1.45x) to improve readability and reduce visual crowding for kids.
 */
export const studentTypography: AppTypography = {
  display: { fontSize: 30, fontWeight: '800', lineHeight: 38, letterSpacing: -0.3 },
  title: { fontSize: 25, fontWeight: '700', lineHeight: 33, letterSpacing: -0.2 },
  heading: { fontSize: 19, fontWeight: '700', lineHeight: 26 },
  subheading: { fontSize: 17, fontWeight: '600', lineHeight: 24 },
  body: { fontSize: 16, fontWeight: '400', lineHeight: 24 },
  bodyMedium: { fontSize: 16, fontWeight: '600', lineHeight: 23 },
  caption: { fontSize: 14, fontWeight: '400', lineHeight: 20 },
  label: { fontSize: 13, fontWeight: '700', lineHeight: 18, letterSpacing: 0.2 },
  button: { fontSize: 17, fontWeight: '700', lineHeight: 22 },
  badge: { fontSize: 12, fontWeight: '700', lineHeight: 16, letterSpacing: 0.2 },
};

/**
 * Parent & Teacher typography — Clean, compact, scannable scale with tabular
 * numbers for dates, counts, and status summaries.
 */
export const parentTeacherTypography: AppTypography = {
  display: { fontSize: 26, fontWeight: '700', lineHeight: 32, letterSpacing: -0.3 },
  title: { fontSize: 22, fontWeight: '700', lineHeight: 28, letterSpacing: -0.2 },
  heading: { fontSize: 17, fontWeight: '600', lineHeight: 23 },
  subheading: { fontSize: 15, fontWeight: '600', lineHeight: 21 },
  body: { fontSize: 15, fontWeight: '400', lineHeight: 21 },
  bodyMedium: { fontSize: 15, fontWeight: '500', lineHeight: 21 },
  caption: { fontSize: 13, fontWeight: '400', lineHeight: 18, fontVariant: ['tabular-nums'] },
  label: { fontSize: 12, fontWeight: '600', lineHeight: 16, letterSpacing: 0.3 },
  button: { fontSize: 15, fontWeight: '600', lineHeight: 20 },
  badge: { fontSize: 11, fontWeight: '600', lineHeight: 15, letterSpacing: 0.3 },
};

/** Default backwards-compatible typography export. */
export const typography: AppTypography = studentTypography;

export function getTypography(audience: AudienceMode): AppTypography {
  return audience === 'parent_teacher' ? parentTeacherTypography : studentTypography;
}
