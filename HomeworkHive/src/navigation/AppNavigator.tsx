import React from 'react';
import { DarkTheme, DefaultTheme, NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import { useAuth } from '../context';
import {
  AssignmentDetailScreen,
  CreateAssignmentScreen,
  RoleSelectScreen,
  SubmissionReviewScreen,
} from '../screens';
import { useAppTheme } from '../theme';
import { RootStackParamList } from '../types';
import { RoleTabNavigator } from './RoleTabNavigator';

const Stack = createNativeStackNavigator<RootStackParamList>();

export function AppNavigator() {
  const { user } = useAuth();
  const { colors, isDark } = useAppTheme();

  const navigationTheme = {
    ...(isDark ? DarkTheme : DefaultTheme),
    colors: {
      ...(isDark ? DarkTheme.colors : DefaultTheme.colors),
      primary: colors.primary,
      background: colors.background,
      card: colors.surface,
      text: colors.text,
      border: colors.border,
      notification: colors.primary,
    },
  };

  return (
    <NavigationContainer theme={navigationTheme}>
      <Stack.Navigator
        screenOptions={{
          headerStyle: { backgroundColor: colors.surface },
          headerTintColor: colors.text,
          headerShadowVisible: false,
          contentStyle: { backgroundColor: colors.background },
        }}
      >
        {!user ? (
          <Stack.Screen
            name="RoleSelect"
            component={RoleSelectScreen}
            options={{ headerShown: false }}
          />
        ) : (
          <>
            <Stack.Screen name="MainTabs" options={{ headerShown: false }}>
              {() => <RoleTabNavigator role={user.role} />}
            </Stack.Screen>

            <Stack.Screen
              name="AssignmentDetail"
              component={AssignmentDetailScreen}
              options={{ title: 'Assignment Details' }}
            />

            {user.role === 'parent' || user.role === 'teacher' ? (
              <Stack.Screen
                name="SubmissionReview"
                component={SubmissionReviewScreen}
                options={{
                  title: user.role === 'teacher' ? 'Submission Review' : 'Child Submission',
                }}
              />
            ) : null}

            {user.role === 'teacher' ? (
              <Stack.Screen
                name="CreateAssignment"
                component={CreateAssignmentScreen}
                options={{ title: 'New Assignment', presentation: 'modal' }}
              />
            ) : null}
          </>
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
}
