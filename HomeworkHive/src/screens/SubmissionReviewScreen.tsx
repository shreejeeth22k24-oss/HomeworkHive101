import React from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { Ionicons } from '@expo/vector-icons';

import { useAuth, useData } from '../context';
import { useAppTheme } from '../theme';
import { RootStackParamList } from '../types';

type Props = NativeStackScreenProps<RootStackParamList, 'SubmissionReview'>;

export function SubmissionReviewScreen({ route }: Props) {
  const { user } = useAuth();
  const { assignments, profiles } = useData();
  const { colors, spacing, radius, typography } = useAppTheme();

  const assignment = assignments.find((a) => a.id === route.params.assignmentId);
  const students = profiles.filter((p) => p.role === 'student');
  const visible = user?.role === 'parent' ? students.slice(0, 1) : students;

  return (
    <ScrollView
      style={{ flex: 1, backgroundColor: colors.background }}
      contentContainerStyle={{ padding: spacing.lg, gap: spacing.md }}
    >
      <Text style={[typography.heading, { color: colors.text }]}>
        {assignment?.title ?? 'Submissions'}
      </Text>
      <Text style={[typography.caption, { color: colors.textSecondary }]}>
        {assignment?.status === 'completed'
          ? 'Marked completed'
          : `Due ${assignment?.dueLabel ?? 'soon'} · pending completion`}
      </Text>

      {visible.map((student) => {
        const done = assignment?.status === 'completed';
        return (
          <View
            key={student.id}
            style={[styles.row, { backgroundColor: colors.surface, borderColor: colors.border, borderRadius: radius.md, padding: spacing.lg }]}
          >
            <Ionicons
              name={done ? 'checkmark-circle' : 'time-outline'}
              size={22}
              color={done ? colors.success : colors.warning}
            />
            <View style={{ flex: 1 }}>
              <Text style={[typography.bodyMedium, { color: colors.text }]}>{student.name}</Text>
              <Text style={[typography.caption, { color: colors.textSecondary }]}>
                {done ? 'Completed' : 'Pending / In progress'} · {student.rewardPoints ?? 0}⭐
              </Text>
            </View>
          </View>
        );
      })}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', gap: 12, borderWidth: 1 },
});
