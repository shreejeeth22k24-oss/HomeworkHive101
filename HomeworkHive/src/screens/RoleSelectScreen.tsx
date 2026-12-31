import React from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

import { useAuth } from '../context';
import { accessibleButtonProps, useAppTheme } from '../theme';
import { UserRole } from '../types';

const ROLE_OPTIONS: {
  role: UserRole;
  title: string;
  description: string;
  icon: keyof typeof Ionicons.glyphMap;
  accentKey: 'primary' | 'secondary' | 'success';
  softKey: 'primarySoft' | 'secondarySoft' | 'successSoft';
}[] = [
  {
    role: 'student',
    title: 'Student',
    description: 'Track homework, due dates & mark tasks done',
    icon: 'school-outline',
    accentKey: 'primary',
    softKey: 'primarySoft',
  },
  {
    role: 'parent',
    title: 'Parent',
    description: 'Check progress, upcoming deadlines & teacher notes',
    icon: 'people-outline',
    accentKey: 'secondary',
    softKey: 'secondarySoft',
  },
  {
    role: 'teacher',
    title: 'Teacher',
    description: 'Create assignments, review submissions & manage classes',
    icon: 'easel-outline',
    accentKey: 'success',
    softKey: 'successSoft',
  },
];

export function RoleSelectScreen() {
  const { signInAsRole } = useAuth();
  const { colors, spacing, radius, typography, tapTargets } = useAppTheme();

  return (
    <ScrollView
      style={{ flex: 1, backgroundColor: colors.background }}
      contentContainerStyle={[
        styles.container,
        { padding: spacing.xl, gap: spacing.lg },
      ]}
    >
      <View style={{ marginTop: spacing.xxxl, marginBottom: spacing.sm }}>
        <Text style={[typography.label, { color: colors.primary }]}>HOMEWORKHIVE</Text>
        <Text style={[typography.display, { color: colors.text, marginTop: spacing.xs }]}>
          Who is using the app?
        </Text>
        <Text style={[typography.body, { color: colors.textSecondary, marginTop: spacing.sm }]}>
          Choose a role to open your tailored workspace. (Offline demo login)
        </Text>
      </View>

      {ROLE_OPTIONS.map((option) => (
        <Pressable
          key={option.role}
          onPress={() => signInAsRole(option.role)}
          {...accessibleButtonProps(`Continue as ${option.title}`, option.description)}
          style={[
            styles.card,
            {
              minHeight: tapTargets.kidFriendly + 20,
              backgroundColor: colors.surface,
              borderColor: colors.border,
              borderRadius: radius.lg,
              padding: spacing.lg,
            },
          ]}
        >
          <View
            style={[
              styles.iconCircle,
              {
                backgroundColor: colors[option.softKey],
                borderRadius: radius.md,
              },
            ]}
          >
            <Ionicons name={option.icon} size={26} color={colors[option.accentKey]} />
          </View>
          <View style={{ flex: 1 }}>
            <Text style={[typography.heading, { color: colors.text }]}>{option.title}</Text>
            <Text style={[typography.caption, { color: colors.textSecondary, marginTop: 2 }]}>
              {option.description}
            </Text>
          </View>
          <Ionicons name="chevron-forward" size={22} color={colors.textSecondary} />
        </Pressable>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
  },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    borderWidth: 1,
  },
  iconCircle: {
    width: 52,
    height: 52,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
