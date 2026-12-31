import React from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

import { useAuth, useData } from '../context';
import { scheduleGentleReminder } from '../services';
import {
  accessibleButtonProps,
  AudienceMode,
  ThemeMode,
  useAppTheme,
} from '../theme';

const MODES: { key: ThemeMode; label: string; icon: keyof typeof Ionicons.glyphMap }[] = [
  { key: 'system', label: 'System', icon: 'phone-portrait-outline' },
  { key: 'light', label: 'Light', icon: 'sunny-outline' },
  { key: 'dark', label: 'Dark', icon: 'moon-outline' },
];

const AUDIENCES: {
  key: AudienceMode;
  label: string;
  subtitle: string;
  icon: keyof typeof Ionicons.glyphMap;
}[] = [
  {
    key: 'student',
    label: 'Kids / Student',
    subtitle: 'Warm colors, larger text & big tap targets',
    icon: 'happy-outline',
  },
  {
    key: 'parent_teacher',
    label: 'Parent / Teacher',
    subtitle: 'Clean, calm & scannable slate palette',
    icon: 'clipboard-outline',
  },
];

export function SettingsScreen() {
  const { user, signOut } = useAuth();
  const { getStudentProfile } = useData();
  const studentProfile = user?.role === 'student' ? getStudentProfile(user.id) : undefined;
  const {
    colors,
    spacing,
    radius,
    typography,
    tapTargets,
    primaryTapHeight,
    mode,
    setMode,
    audience,
    setAudience,
  } = useAppTheme();

  return (
    <ScrollView
      style={{ flex: 1, backgroundColor: colors.background }}
      contentContainerStyle={{ padding: spacing.lg, gap: spacing.lg }}
    >
      <View
        style={[
          styles.card,
          {
            backgroundColor: colors.surface,
            borderColor: colors.border,
            borderRadius: radius.lg,
            padding: spacing.lg,
          },
        ]}
      >
        <View style={[styles.avatar, { backgroundColor: colors.primarySoft }]}>
          <Ionicons name="school" size={26} color={colors.primary} />
        </View>
        <View style={{ flex: 1 }}>
          <Text style={[typography.heading, { color: colors.text }]}>
            {user?.name ?? 'HomeworkHive User'}
          </Text>
          <Text style={[typography.caption, { color: colors.textSecondary, marginTop: 2 }]}>
            {user ? `${user.role.toUpperCase()} · ${user.subtitle}` : 'Offline-first workspace'}
          </Text>
        </View>
      </View>

      <View
        style={[
          styles.section,
          {
            backgroundColor: colors.surface,
            borderColor: colors.border,
            borderRadius: radius.lg,
            padding: spacing.lg,
          },
        ]}
      >
        <Text style={[typography.heading, { color: colors.text }]}>View Palette</Text>
        <View style={{ gap: spacing.sm, marginTop: spacing.md }}>
          {AUDIENCES.map((option) => {
            const selected = audience === option.key;
            return (
              <Pressable
                key={option.key}
                onPress={() => setAudience(option.key)}
                {...accessibleButtonProps(option.label, option.subtitle)}
                accessibilityState={{ selected }}
                style={[
                  styles.audienceOption,
                  {
                    minHeight: tapTargets.listRow,
                    backgroundColor: selected ? colors.primarySoft : colors.background,
                    borderColor: selected ? colors.primary : colors.border,
                    borderRadius: radius.md,
                    padding: spacing.md,
                  },
                ]}
              >
                <Ionicons
                  name={option.icon}
                  size={22}
                  color={selected ? colors.primary : colors.textSecondary}
                />
                <View style={{ flex: 1 }}>
                  <Text
                    style={[
                      typography.bodyMedium,
                      { color: selected ? colors.primary : colors.text },
                    ]}
                  >
                    {option.label}
                  </Text>
                  <Text style={[typography.caption, { color: colors.textSecondary }]}>
                    {option.subtitle}
                  </Text>
                </View>
                {selected ? (
                  <Ionicons name="checkmark-circle" size={22} color={colors.primary} />
                ) : null}
              </Pressable>
            );
          })}
        </View>
      </View>

      <View
        style={[
          styles.section,
          {
            backgroundColor: colors.surface,
            borderColor: colors.border,
            borderRadius: radius.lg,
            padding: spacing.lg,
          },
        ]}
      >
        <Text style={[typography.heading, { color: colors.text }]}>Appearance</Text>
        <View style={[styles.modeRow, { marginTop: spacing.md }]}>
          {MODES.map((option) => {
            const selected = mode === option.key;
            return (
              <Pressable
                key={option.key}
                onPress={() => setMode(option.key)}
                {...accessibleButtonProps(`${option.label} theme`)}
                accessibilityState={{ selected }}
                style={[
                  styles.modeOption,
                  {
                    minHeight: primaryTapHeight,
                    backgroundColor: selected ? colors.primarySoft : colors.background,
                    borderColor: selected ? colors.primary : colors.border,
                    borderRadius: radius.md,
                  },
                ]}
              >
                <Ionicons
                  name={option.icon}
                  size={18}
                  color={selected ? colors.primary : colors.textSecondary}
                />
                <Text
                  style={[
                    typography.label,
                    { color: selected ? colors.primary : colors.textSecondary },
                  ]}
                >
                  {option.label}
                </Text>
              </Pressable>
            );
          })}
        </View>
      </View>

      <Pressable
        onPress={signOut}
        {...accessibleButtonProps('Switch role or sign out')}
        style={[
          styles.signOutBtn,
          {
            minHeight: primaryTapHeight,
            backgroundColor: colors.dangerSoft,
            borderColor: colors.danger,
            borderRadius: radius.md,
          },
        ]}
      >
        <Ionicons name="log-out-outline" size={20} color={colors.danger} />
        <Text style={[typography.button, { color: colors.danger }]}>Switch Role / Sign Out</Text>
      </Pressable>

      {studentProfile?.inviteCode ? (
        <View
          style={[
            styles.section,
            {
              backgroundColor: colors.secondarySoft,
              borderColor: colors.secondary,
              borderRadius: radius.lg,
              padding: spacing.lg,
            },
          ]}
        >
          <Text style={[typography.label, { color: colors.secondary }]}>PARENT LINK INVITE CODE</Text>
          <Text style={[typography.display, { color: colors.text, letterSpacing: 2, marginTop: 4 }]}>
            {studentProfile.inviteCode}
          </Text>
          <Text style={[typography.caption, { color: colors.textSecondary, marginTop: 4 }]}>
            Share this code with your parent so they can follow your progress.
          </Text>
        </View>
      ) : null}

      <Pressable
        onPress={() => {
          void scheduleGentleReminder('HomeworkHive Reminder', 'Time for a quick homework check-in!', 5);
        }}
        {...accessibleButtonProps('Send gentle test reminder')}
        style={[
          styles.signOutBtn,
          {
            minHeight: primaryTapHeight,
            backgroundColor: colors.surface,
            borderColor: colors.border,
            borderRadius: radius.md,
          },
        ]}
      >
        <Ionicons name="notifications-outline" size={20} color={colors.primary} />
        <Text style={[typography.bodyMedium, { color: colors.text }]}>Test Gentle Reminder</Text>
      </Pressable>

      <Text style={[typography.caption, { color: colors.textSecondary, textAlign: 'center' }]}>
        HomeworkHive · v1.0.0
      </Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    borderWidth: 1,
  },
  avatar: {
    width: 52,
    height: 52,
    borderRadius: 26,
    alignItems: 'center',
    justifyContent: 'center',
  },
  section: {
    borderWidth: 1,
  },
  modeRow: {
    flexDirection: 'row',
    gap: 8,
  },
  modeOption: {
    flex: 1,
    paddingVertical: 12,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    borderWidth: 1,
  },
  audienceOption: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    borderWidth: 1,
  },
  signOutBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    borderWidth: 1,
  },
});
