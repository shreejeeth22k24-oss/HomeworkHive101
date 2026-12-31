export type AudienceMode = 'student' | 'parent_teacher';

export interface SubjectPalette {
  math: string;
  science: string;
  language: string;
  social: string;
  computing: string;
  arts: string;
}

export interface AppColors {
  // Surfaces & backgrounds
  background: string;
  surface: string;
  surfaceElevated: string;
  surfaceMuted: string;

  // Text & borders
  text: string;
  textSecondary: string;
  border: string;
  focusRing: string;
  overlay: string;

  // Brand accents
  primary: string;
  primarySoft: string;
  primaryText: string;
  secondary: string;
  secondarySoft: string;

  // Semantic status colors
  success: string;
  successSoft: string;
  warning: string;
  warningSoft: string;
  danger: string;
  dangerSoft: string;
  info: string;
  infoSoft: string;

  // Subject tags (distinct & colorblind-aware)
  subjects: SubjectPalette;
}

/**
 * Student palette (Light) — Warm, friendly, cheerful honeybee & sky tones
 * with high-contrast charcoal text designed for easy reading by school kids.
 */
export const studentLightColors: AppColors = {
  background: '#FFFBF2',
  surface: '#FFFFFF',
  surfaceElevated: '#FFFFFF',
  surfaceMuted: '#F5EFE2',

  text: '#1F2937',
  textSecondary: '#4B5563',
  border: '#E7DCC6',
  focusRing: '#0284C7',
  overlay: 'rgba(31, 41, 55, 0.4)',

  primary: '#B45309', // Warm honey amber (AA+ contrast with white text)
  primarySoft: '#FEF3C7',
  primaryText: '#FFFFFF',
  secondary: '#0369A1', // Friendly sky blue
  secondarySoft: '#E0F2FE',

  success: '#047857',
  successSoft: '#D1FAE5',
  warning: '#92400E',
  warningSoft: '#FDE68A',
  danger: '#B91C1C',
  dangerSoft: '#FEE2E2',
  info: '#0369A1',
  infoSoft: '#E0F2FE',

  subjects: {
    math: '#2563EB',
    science: '#7C3AED',
    language: '#059669',
    social: '#C2410C',
    computing: '#0284C7',
    arts: '#BE185D',
  },
};

/**
 * Student palette (Dark) — Soft twilight navy-charcoal with warm, low-glare
 * accents that stay cheerful without straining young eyes.
 */
export const studentDarkColors: AppColors = {
  background: '#12151C',
  surface: '#1B202B',
  surfaceElevated: '#242B3A',
  surfaceMuted: '#161A23',

  text: '#F9FAFB',
  textSecondary: '#CBD5E1',
  border: '#334155',
  focusRing: '#38BDF8',
  overlay: 'rgba(0, 0, 0, 0.6)',

  primary: '#FBBF24',
  primarySoft: '#3B2E12',
  primaryText: '#111827',
  secondary: '#38BDF8',
  secondarySoft: '#0F2E42',

  success: '#34D399',
  successSoft: '#123128',
  warning: '#FCD34D',
  warningSoft: '#3B2F12',
  danger: '#F87171',
  dangerSoft: '#3F1D1D',
  info: '#38BDF8',
  infoSoft: '#0F2E42',

  subjects: {
    math: '#60A5FA',
    science: '#A78BFA',
    language: '#34D399',
    social: '#FB923C',
    computing: '#38BDF8',
    arts: '#F472B6',
  },
};

/**
 * Parent & Teacher palette (Light) — Clean, calm, high-contrast slate & indigo
 * built for fast scanning across assignments, progress, and due dates.
 */
export const parentTeacherLightColors: AppColors = {
  background: '#F8FAFC',
  surface: '#FFFFFF',
  surfaceElevated: '#FFFFFF',
  surfaceMuted: '#F1F5F9',

  text: '#0F172A',
  textSecondary: '#475569',
  border: '#E2E8F0',
  focusRing: '#1D4ED8',
  overlay: 'rgba(15, 23, 42, 0.45)',

  primary: '#1E40AF', // Deep indigo-blue (high contrast, trustworthy)
  primarySoft: '#DBEAFE',
  primaryText: '#FFFFFF',
  secondary: '#0F766E', // Calm teal accent
  secondarySoft: '#CCFBF1',

  success: '#15803D',
  successSoft: '#DCFCE7',
  warning: '#A16207',
  warningSoft: '#FEF9C3',
  danger: '#BE123C',
  dangerSoft: '#FFE4E6',
  info: '#1D4ED8',
  infoSoft: '#DBEAFE',

  subjects: {
    math: '#1D4ED8',
    science: '#6D28D9',
    language: '#0F766E',
    social: '#B45309',
    computing: '#0369A1',
    arts: '#9D174D',
  },
};

/**
 * Parent & Teacher palette (Dark) — Crisp slate-midnight surfaces with clear
 * hierarchy and restrained semantic status colors for effortless review.
 */
export const parentTeacherDarkColors: AppColors = {
  background: '#0B1120',
  surface: '#131C31',
  surfaceElevated: '#1B2742',
  surfaceMuted: '#0F172A',

  text: '#F1F5F9',
  textSecondary: '#94A3B8',
  border: '#24324D',
  focusRing: '#60A5FA',
  overlay: 'rgba(2, 6, 23, 0.65)',

  primary: '#60A5FA',
  primarySoft: '#172554',
  primaryText: '#0B1120',
  secondary: '#2DD4BF',
  secondarySoft: '#134E4A',

  success: '#4ADE80',
  successSoft: '#143322',
  warning: '#FACC15',
  warningSoft: '#3B3010',
  danger: '#FB7185',
  dangerSoft: '#3F1724',
  info: '#60A5FA',
  infoSoft: '#172554',

  subjects: {
    math: '#60A5FA',
    science: '#A78BFA',
    language: '#2DD4BF',
    social: '#FBBF24',
    computing: '#38BDF8',
    arts: '#F472B6',
  },
};

/** Backwards-compatible aliases pointing to the default student palette. */
export const lightColors: AppColors = studentLightColors;
export const darkColors: AppColors = studentDarkColors;

export function getPalette(audience: AudienceMode, isDark: boolean): AppColors {
  if (audience === 'parent_teacher') {
    return isDark ? parentTeacherDarkColors : parentTeacherLightColors;
  }
  return isDark ? studentDarkColors : studentLightColors;
}
