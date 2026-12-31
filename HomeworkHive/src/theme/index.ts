export {
  lightColors,
  darkColors,
  studentLightColors,
  studentDarkColors,
  parentTeacherLightColors,
  parentTeacherDarkColors,
  getPalette,
} from './colors';
export type { AppColors, AudienceMode, SubjectPalette } from './colors';

export {
  typography,
  studentTypography,
  parentTeacherTypography,
  getTypography,
} from './typography';
export type { AppTypography } from './typography';

export {
  spacing,
  radius,
  studentRadius,
  parentTeacherRadius,
  getRadius,
  tapTargets,
  hitSlop,
  shadows,
} from './spacing';
export type { AppRadius } from './spacing';

export {
  CONTRAST_GUIDELINES,
  minTapTarget,
  accessibleButtonProps,
  getAssignmentA11yLabel,
} from './accessibility';

export { ThemeProvider, useAppTheme } from './ThemeContext';
export type { ThemeMode, ThemeProviderProps } from './ThemeContext';
