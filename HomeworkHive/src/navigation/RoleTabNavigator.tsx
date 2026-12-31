import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';

import {
  DashboardScreen,
  HomeworkScreen,
  ParentOverviewScreen,
  ScheduleScreen,
  SettingsScreen,
  TeacherClassesScreen,
} from '../screens';
import { useAppTheme } from '../theme';
import {
  ParentTabParamList,
  StudentTabParamList,
  TeacherTabParamList,
  UserRole,
} from '../types';

const StudentTab = createBottomTabNavigator<StudentTabParamList>();
const ParentTab = createBottomTabNavigator<ParentTabParamList>();
const TeacherTab = createBottomTabNavigator<TeacherTabParamList>();

type IconPair = {
  active: keyof typeof Ionicons.glyphMap;
  inactive: keyof typeof Ionicons.glyphMap;
};

function useSharedTabOptions() {
  const { colors, tapTargets } = useAppTheme();

  return {
    headerStyle: { backgroundColor: colors.surface },
    headerTintColor: colors.text,
    headerShadowVisible: false,
    tabBarStyle: {
      backgroundColor: colors.surface,
      borderTopColor: colors.border,
      minHeight: tapTargets.tabBarHeight,
      paddingBottom: 8,
      paddingTop: 6,
    },
    tabBarActiveTintColor: colors.primary,
    tabBarInactiveTintColor: colors.textSecondary,
  };
}

function renderIcon(pair: IconPair) {
  return ({ focused, color, size }: { focused: boolean; color: string; size: number }) => (
    <Ionicons name={focused ? pair.active : pair.inactive} size={size} color={color} />
  );
}

const STUDENT_ICONS: Record<keyof StudentTabParamList, IconPair> = {
  Dashboard: { active: 'home', inactive: 'home-outline' },
  Homework: { active: 'book', inactive: 'book-outline' },
  Schedule: { active: 'calendar', inactive: 'calendar-outline' },
  Settings: { active: 'settings', inactive: 'settings-outline' },
};

const PARENT_ICONS: Record<keyof ParentTabParamList, IconPair> = {
  Overview: { active: 'stats-chart', inactive: 'stats-chart-outline' },
  Homework: { active: 'checkmark-done', inactive: 'checkmark-done-outline' },
  Schedule: { active: 'calendar', inactive: 'calendar-outline' },
  Settings: { active: 'settings', inactive: 'settings-outline' },
};

const TEACHER_ICONS: Record<keyof TeacherTabParamList, IconPair> = {
  Classes: { active: 'easel', inactive: 'easel-outline' },
  Assignments: { active: 'book', inactive: 'book-outline' },
  Review: { active: 'clipboard', inactive: 'clipboard-outline' },
  Settings: { active: 'settings', inactive: 'settings-outline' },
};

export function RoleTabNavigator({ role }: { role: UserRole }) {
  const sharedOptions = useSharedTabOptions();

  if (role === 'parent') {
    return (
      <ParentTab.Navigator screenOptions={sharedOptions}>
        <ParentTab.Screen
          name="Overview"
          component={ParentOverviewScreen}
          options={{ title: 'Overview', tabBarIcon: renderIcon(PARENT_ICONS.Overview) }}
        />
        <ParentTab.Screen
          name="Homework"
          component={HomeworkScreen}
          options={{ title: 'Child Tasks', tabBarIcon: renderIcon(PARENT_ICONS.Homework) }}
        />
        <ParentTab.Screen
          name="Schedule"
          component={ScheduleScreen}
          options={{ title: 'Deadlines', tabBarIcon: renderIcon(PARENT_ICONS.Schedule) }}
        />
        <ParentTab.Screen
          name="Settings"
          component={SettingsScreen}
          options={{ title: 'Settings', tabBarIcon: renderIcon(PARENT_ICONS.Settings) }}
        />
      </ParentTab.Navigator>
    );
  }

  if (role === 'teacher') {
    return (
      <TeacherTab.Navigator screenOptions={sharedOptions}>
        <TeacherTab.Screen
          name="Classes"
          component={TeacherClassesScreen}
          options={{ title: 'Classes', tabBarIcon: renderIcon(TEACHER_ICONS.Classes) }}
        />
        <TeacherTab.Screen
          name="Assignments"
          component={HomeworkScreen}
          options={{ title: 'Assignments', tabBarIcon: renderIcon(TEACHER_ICONS.Assignments) }}
        />
        <TeacherTab.Screen
          name="Review"
          component={ScheduleScreen}
          options={{ title: 'Calendar', tabBarIcon: renderIcon(TEACHER_ICONS.Review) }}
        />
        <TeacherTab.Screen
          name="Settings"
          component={SettingsScreen}
          options={{ title: 'Settings', tabBarIcon: renderIcon(TEACHER_ICONS.Settings) }}
        />
      </TeacherTab.Navigator>
    );
  }

  return (
    <StudentTab.Navigator screenOptions={sharedOptions}>
      <StudentTab.Screen
        name="Dashboard"
        component={DashboardScreen}
        options={{ title: 'Dashboard', tabBarIcon: renderIcon(STUDENT_ICONS.Dashboard) }}
      />
      <StudentTab.Screen
        name="Homework"
        component={HomeworkScreen}
        options={{ title: 'Homework', tabBarIcon: renderIcon(STUDENT_ICONS.Homework) }}
      />
      <StudentTab.Screen
        name="Schedule"
        component={ScheduleScreen}
        options={{ title: 'Schedule', tabBarIcon: renderIcon(STUDENT_ICONS.Schedule) }}
      />
      <StudentTab.Screen
        name="Settings"
        component={SettingsScreen}
        options={{ title: 'Settings', tabBarIcon: renderIcon(STUDENT_ICONS.Settings) }}
      />
    </StudentTab.Navigator>
  );
}
