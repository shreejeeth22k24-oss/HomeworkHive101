import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';

import {
  DashboardScreen,
  HomeworkScreen,
  MessagesScreen,
  ParentOversightScreen,
  ParentOverviewScreen,
  ParentRewardsScreen,
  RewardsCatalogScreen,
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

export function RoleTabNavigator({ role }: { role: UserRole }) {
  const sharedOptions = useSharedTabOptions();

  if (role === 'parent') {
    return (
      <ParentTab.Navigator screenOptions={sharedOptions}>
        <ParentTab.Screen name="Overview" component={ParentOverviewScreen} options={{ title: 'Overview', tabBarIcon: renderIcon({ active: 'stats-chart', inactive: 'stats-chart-outline' }) }} />
        <ParentTab.Screen name="Oversight" component={ParentOversightScreen} options={{ title: 'Work', tabBarIcon: renderIcon({ active: 'checkmark-done', inactive: 'checkmark-done-outline' }) }} />
        <ParentTab.Screen name="Rewards" component={ParentRewardsScreen} options={{ title: 'Rewards', tabBarIcon: renderIcon({ active: 'gift', inactive: 'gift-outline' }) }} />
        <ParentTab.Screen name="Messages" component={MessagesScreen} options={{ title: 'Chat', tabBarIcon: renderIcon({ active: 'chatbubbles', inactive: 'chatbubbles-outline' }) }} />
        <ParentTab.Screen name="Settings" component={SettingsScreen} options={{ title: 'Settings', tabBarIcon: renderIcon({ active: 'settings', inactive: 'settings-outline' }) }} />
      </ParentTab.Navigator>
    );
  }

  if (role === 'teacher') {
    return (
      <TeacherTab.Navigator screenOptions={sharedOptions}>
        <TeacherTab.Screen name="Classes" component={TeacherClassesScreen} options={{ title: 'Classes', tabBarIcon: renderIcon({ active: 'easel', inactive: 'easel-outline' }) }} />
        <TeacherTab.Screen name="Assignments" component={HomeworkScreen} options={{ title: 'Tasks', tabBarIcon: renderIcon({ active: 'book', inactive: 'book-outline' }) }} />
        <TeacherTab.Screen name="Messages" component={MessagesScreen} options={{ title: 'Chat', tabBarIcon: renderIcon({ active: 'chatbubbles', inactive: 'chatbubbles-outline' }) }} />
        <TeacherTab.Screen name="Settings" component={SettingsScreen} options={{ title: 'Settings', tabBarIcon: renderIcon({ active: 'settings', inactive: 'settings-outline' }) }} />
      </TeacherTab.Navigator>
    );
  }

  return (
    <StudentTab.Navigator screenOptions={sharedOptions}>
      <StudentTab.Screen name="Dashboard" component={DashboardScreen} options={{ title: 'Today', tabBarIcon: renderIcon({ active: 'home', inactive: 'home-outline' }) }} />
      <StudentTab.Screen name="Homework" component={HomeworkScreen} options={{ title: 'Homework', tabBarIcon: renderIcon({ active: 'book', inactive: 'book-outline' }) }} />
      <StudentTab.Screen name="Rewards" component={RewardsCatalogScreen} options={{ title: 'Rewards', tabBarIcon: renderIcon({ active: 'star', inactive: 'star-outline' }) }} />
      <StudentTab.Screen name="Settings" component={SettingsScreen} options={{ title: 'Settings', tabBarIcon: renderIcon({ active: 'settings', inactive: 'settings-outline' }) }} />
    </StudentTab.Navigator>
  );
}
