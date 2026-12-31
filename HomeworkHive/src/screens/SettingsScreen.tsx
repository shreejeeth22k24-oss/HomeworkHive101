import React from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

import { ThemeMode, useAppTheme } from '../theme';

const MODES: { key: ThemeMode; label: string; icon: keyof typeof Ionicons.glyphMap }[] = [
  { key: 'system', label: 'System', icon: 'phone-portrait-outline' },
  { key: 'light', label: 'Light', icon: 'sunny-outline' },
  { key: 'dark', label: 'Dark', icon: 'moon-outline' },
];

export function SettingsScreen() {
  const { colors, spacing, radius, typography, mode, setMode } = useAppTheme();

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
          <Text style={[typography.heading, { color: colors.text }]}>HomeworkHive Student</Text>
          <Text style={[typography.caption, { color: colors.textSecondary, marginTop: 2 }]}>
            Offline-first starter workspace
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
        <Text style={[typography.heading, { color: colors.text }]}>Appearance</Text>
        <View style={[styles.modeRow, { marginTop: spacing.md }]}>
          {MODES.map((option) => {
            const selected = mode === option.key;
            return (
              <Pressable
                key={option.key}
                onPress={() => setMode(option.key)}
                style={[
                  styles.modeOption,
                  {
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
    gap: 6,
    borderWidth: 1,
  },
});
