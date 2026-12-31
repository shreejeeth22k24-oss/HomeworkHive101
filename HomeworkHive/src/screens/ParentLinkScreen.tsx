import React, { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

import { useAuth, useData } from '../context';
import { useAppTheme } from '../theme';

export function ParentLinkScreen() {
  const { user } = useAuth();
  const { getLinkedStudents, linkParentToStudent } = useData();
  const { colors, spacing, radius, typography, primaryTapHeight } = useAppTheme();

  const [code, setCode] = useState('');
  const [feedback, setFeedback] = useState<{ ok: boolean; message: string } | null>(null);

  const linkedStudents = user ? getLinkedStudents(user.id) : [];

  const handleLink = () => {
    if (!user) return;
    const result = linkParentToStudent(user.id, code);
    setFeedback(result);
    if (result.ok) setCode('');
  };

  return (
    <ScrollView
      style={{ flex: 1, backgroundColor: colors.background }}
      contentContainerStyle={{ padding: spacing.lg, gap: spacing.lg }}
      keyboardShouldPersistTaps="handled"
    >
      <View
        style={[
          styles.card,
          {
            backgroundColor: colors.surface,
            borderColor: colors.border,
            borderRadius: radius.lg,
            padding: spacing.lg,
            gap: spacing.md,
          },
        ]}
      >
        <Text style={[typography.heading, { color: colors.text }]}>Link a Student Account</Text>
        <Text style={[typography.body, { color: colors.textSecondary }]}>
          Ask your child for the 8-character invite code shown in their HomeworkHive Settings screen. (Demo code: HIVE-4821)
        </Text>

        <TextInput
          value={code}
          onChangeText={setCode}
          autoCapitalize="characters"
          placeholder="HIVE-4821"
          placeholderTextColor={colors.textSecondary}
          style={[
            styles.input,
            typography.heading,
            {
              minHeight: primaryTapHeight,
              backgroundColor: colors.background,
              borderColor: colors.border,
              color: colors.text,
              borderRadius: radius.md,
              paddingHorizontal: spacing.md,
              letterSpacing: 1.5,
            },
          ]}
        />

        {feedback ? (
          <View
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              gap: 8,
              backgroundColor: feedback.ok ? colors.successSoft : colors.dangerSoft,
              borderRadius: radius.md,
              padding: spacing.md,
            }}
          >
            <Ionicons
              name={feedback.ok ? 'checkmark-circle' : 'alert-circle'}
              size={18}
              color={feedback.ok ? colors.success : colors.danger}
            />
            <Text style={[typography.caption, { color: feedback.ok ? colors.success : colors.danger, flex: 1 }]}>
              {feedback.message}
            </Text>
          </View>
        ) : null}

        <Pressable
          onPress={handleLink}
          style={[
            styles.button,
            {
              minHeight: primaryTapHeight,
              backgroundColor: colors.primary,
              borderRadius: radius.md,
            },
          ]}
        >
          <Text style={[typography.button, { color: colors.primaryText }]}>Link Child</Text>
        </Pressable>
      </View>

      <View style={{ gap: spacing.sm }}>
        <Text style={[typography.heading, { color: colors.text }]}>Linked Children</Text>
        {linkedStudents.map((child) => (
          <View
            key={child.id}
            style={[
              styles.childRow,
              {
                backgroundColor: colors.surface,
                borderColor: colors.border,
                borderRadius: radius.md,
                padding: spacing.md,
              },
            ]}
          >
            <Text style={{ fontSize: 26 }}>{child.avatarEmoji ?? '🐝'}</Text>
            <View style={{ flex: 1 }}>
              <Text style={[typography.bodyMedium, { color: colors.text }]}>{child.name}</Text>
              <Text style={[typography.caption, { color: colors.textSecondary }]}>
                {child.gradeLevel ?? child.subtitle ?? 'Student'} · Code: {child.inviteCode ?? '—'}
              </Text>
            </View>
            <Ionicons name="checkmark-circle" size={20} color={colors.success} />
          </View>
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  card: { borderWidth: 1 },
  input: { borderWidth: 1 },
  button: { alignItems: 'center', justifyContent: 'center' },
  childRow: { flexDirection: 'row', alignItems: 'center', gap: 12, borderWidth: 1 },
});
