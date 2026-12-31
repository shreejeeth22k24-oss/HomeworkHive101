/** Root stack navigator wrapping auth, role tabs, and detail/modal routes. */
export type RootStackParamList = {
  SignIn: undefined;
  SignUp: undefined;
  ForgotPassword: undefined;
  RoleSelect: undefined;
  MainTabs: undefined;
  AssignmentDetail: { assignmentId: string };
  AssignmentForm: { assignmentId?: string } | undefined;
  SubmissionReview: { assignmentId: string };
  CreateAssignment: undefined;
  ParentLink: undefined;
  Notifications: undefined;
  Messages: { assignmentId?: string } | undefined;
};

/** Bottom tabs for Student role. */
export type StudentTabParamList = {
  Dashboard: undefined;
  Homework: undefined;
  Rewards: undefined;
  Settings: undefined;
};

/** Bottom tabs for Parent role. */
export type ParentTabParamList = {
  Overview: undefined;
  Oversight: undefined;
  Rewards: undefined;
  Messages: undefined;
  Settings: undefined;
};

/** Bottom tabs for Teacher role. */
export type TeacherTabParamList = {
  Classes: undefined;
  Assignments: undefined;
  Messages: undefined;
  Settings: undefined;
};

export type RootTabParamList = StudentTabParamList;
