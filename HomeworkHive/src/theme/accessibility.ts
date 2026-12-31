import { AccessibilityRole, ViewStyle } from 'react-native';

import { tapTargets } from './spacing';

/** WCAG 2.1 contrast thresholds used to guide HomeworkHive color tokens. */
export const CONTRAST_GUIDELINES = {
  aaNormalText: 4.5,
  aaLargeText: 3.0,
  aaaNormalText: 7.0,
  maxFontScale: 1.6,
} as const;

/** Enforce a minimum accessible touch target (default 48dp; 56dp for kids). */
export function minTapTarget(size: number = tapTargets.minimum): ViewStyle {
  return {
    minWidth: size,
    minHeight: size,
    justifyContent: 'center',
  };
}

/** Convenience props for accessible interactive controls. */
export function accessibleButtonProps(label: string, hint?: string) {
  return {
    accessible: true,
    accessibilityRole: 'button' as AccessibilityRole,
    accessibilityLabel: label,
    accessibilityHint: hint,
  };
}

/** Plain-English status descriptions for screen readers. */
export function getAssignmentA11yLabel(
  title: string,
  subject: string,
  dueLabel: string,
  completed: boolean
): string {
  const status = completed ? 'Completed' : 'Pending';
  return `${status}: ${title}, ${subject}, due ${dueLabel}`;
}
