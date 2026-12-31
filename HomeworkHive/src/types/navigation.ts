/** Root stack navigator wrapping role selection, role tabs, and detail/modal routes. */
export type RootStackParamList = {
  RoleSelect: undefined;
  MainTabs: undefined;
  AssignmentDetail: { assignmentId: string };
  SubmissionReview: { assignmentId: string };
  CreateAssignment: undefined;
};

/** Bottom tabs for Student role. */
export type StudentTabParamList = {
  Dashboard: undefined;
  Homework: undefined;
  Schedule: undefined;
  Settings: undefined;
};

/** Bottom tabs for Parent role. */
export type ParentTabParamList = {
  Overview: undefined;
  Homework: undefined;
  Schedule: undefined;
  Settings: undefined;
};

/** Bottom tabs for Teacher role. */
export type TeacherTabParamList = {
  Classes: undefined;
  Assignments: undefined;
  Review: undefined;
  Settings: undefined;
};

/** Backwards-compatible alias for student tabs. */
export type RootTabParamList = StudentTabParamList;
