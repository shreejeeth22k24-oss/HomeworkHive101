import React, { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { Ionicons } from '@expo/vector-icons';

import { useAuth } from '../context';
import { SAMPLE_ASSIGNMENTS } from '../data/sampleAssignments';
import { accessibleButtonProps, useAppTheme } from '../theme';
import { RootStackParamList } from '../types';

type Props = NativeStackScreenProps<RootStackParamList, 'AssignmentDetail'>;

export function AssignmentDetailScreen({ route, navigation }: Props) {
  const { assignmentId } = route.params;
  const { user } = useAuth();
  const { colors, spacing, radius, typography, primaryTapHeight } = useAppTheme();

  const assignment = SAMPLE_ASSIGNMENTS.find((a) => a.id === assignmentId);
  const [completed, setCompleted] = useState(assignment?.status === 'completed');

  if (!assignment) {
    return (
      <View style={[styles.centered, { backgroundColor: colors.background, padding: spacing.xl }]}>
        <Text style={[typography.heading, { color: colors.text }]}>Assignment not found</Text>
      </View>
    );
  }

  const isAdult = user?.role === 'parent' || user?.role === 'teacher';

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
            padding: spacing.xl,
            gap: spacing.md,
          },
        ]}
      >
        <View style={[styles.subjectChip, { backgroundColor: assignment.subject.color + '1A', borderRadius: radius.pill }]}>
          <View style={[styles.dot, { backgroundColor: assignment.subject.color }]} />
          <Text style={[typography.label, { color: assignment.subject.color }]}>
            {assignment.subject.name}
          </Text>
        </View>

        <Text style={[typography.title, { color: colors.text }]}>{assignment.title}</Text>

        <View style={styles.metaRow}>
          <Ionicons name="time-outline" size={18} color={colors.textSecondary} />
          <Text style={[typography.body, { color: colors.textSecondary }]}>
            Due: {assignment.dueLabel}
          </Text>
        </View>

        <View style={styles.metaRow}>
          <Ionicons name="flag-outline" size={18} color={colors.textSecondary} />
          <Text style={[typography.body, { color: colors.textSecondary }]}>
            Priority: {assignment.priority.toUpperCase()}
          </Text>
        </View>

        {assignment.notes ? (
          <View
            style={{
              backgroundColor: colors.surfaceMuted,
              borderRadius: radius.md,
              padding: spacing.md,
              marginTop: spacing.xs,
            }}
          >
            <Text style={[typography.label, { color: colors.textSecondary }]}>NOTES</Text>
            <Text style={[typography.body, { color: colors.text, marginTop: spacing.xs }]}>
              {assignment.notes}
            </Text>
          </View>
        ) : null}
      </View>

      {user?.role === 'student' ? (
        <Pressable
          onPress={() => setCompleted((prev) => !prev)}
          {...accessibleButtonProps(completed ? 'Mark as pending' : 'Mark as completed')}
          style={[
            styles.primaryBtn,
            {
              minHeight: primaryTapHeight,
              backgroundColor: completed ? colors.success : colors.primary,
              borderRadius: radius.md,
              paddingHorizontal: spacing.xl,
            },
          ]}
        >
          <Ionicons
            name={completed ? 'checkmark-circle' : 'ellipse-outline'}
            size={22}
            color={colors.primaryText}
          />
          <Text style={[typography.button, { color: colors.primaryText }]}>
            {completed ? 'Completed' : 'Mark as Completed'}
          </Text>
        </Pressable>
      ) : null}

      {isAdult ? (
        <Pressable
          onPress={() => navigation.navigate('SubmissionReview', { assignmentId: assignment.id })}
          {...accessibleButtonProps('Review submissions')}
          style={[
            styles.primaryBtn,
            {
              minHeight: primaryTapHeight,
              backgroundColor: colors.primary,
              borderRadius: radius.md,
              paddingHorizontal: spacing.xl,
            },
          ]}
        >
          <Ionicons name="document-text-outline" size={20} color={colors.primaryText} />
          <Text style={[typography.button, { color: colors.primaryText }]}>
            {user?.role === 'teacher' ? 'Review Submissions' : 'View Child Submission'}
          </Text>
        </Pressable>
      ) : null}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  centered: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  card: { borderWidth: 1 },
  subjectChip: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    gap: 6,
    paddingHorizontal: 12,
    paddingVertical: 6,
  },
  dot: { width: 8, height: 8, borderRadius: 4 },
  metaRow: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  primaryBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
});
