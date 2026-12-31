import React from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { Ionicons } from '@expo/vector-icons';

import { useAuth } from '../context';
import { SAMPLE_ASSIGNMENTS } from '../data/sampleAssignments';
import { useAppTheme } from '../theme';
import { RootStackParamList } from '../types';

type Props = NativeStackScreenProps<RootStackParamList, 'SubmissionReview'>;

const DEMO_SUBMISSIONS = [
  { id: 's-1', student: 'Aarav Patel', status: 'Submitted', time: 'Today · 3:40 PM', done: true },
  { id: 's-2', student: 'Diya Nair', status: 'In progress', time: 'Due 5:00 PM', done: false },
  { id: 's-3', student: 'Rohan Mehta', status: 'Submitted', time: 'Today · 2:15 PM', done: true },
];

export function SubmissionReviewScreen({ route }: Props) {
  const { user } = useAuth();
  const { colors, spacing, radius, typography } = useAppTheme();
  const assignment = SAMPLE_ASSIGNMENTS.find((a) => a.id === route.params.assignmentId);

  const visibleSubmissions =
    user?.role === 'parent' ? DEMO_SUBMISSIONS.slice(0, 1) : DEMO_SUBMISSIONS;

  return (
    <ScrollView
      style={{ flex: 1, backgroundColor: colors.background }}
      contentContainerStyle={{ padding: spacing.lg, gap: spacing.md }}
    >
      <Text style={[typography.heading, { color: colors.text }]}>
        {assignment?.title ?? 'Submissions'}
      </Text>
      <Text style={[typography.caption, { color: colors.textSecondary }]}>
        {user?.role === 'parent'
          ? 'Showing status for your linked student.'
          : `${visibleSubmissions.filter((s) => s.done).length}/${visibleSubmissions.length} submitted (demo data)`}
      </Text>

      {visibleSubmissions.map((sub) => (
        <View
          key={sub.id}
          style={[
            styles.row,
            {
              backgroundColor: colors.surface,
              borderColor: colors.border,
              borderRadius: radius.md,
              padding: spacing.lg,
            },
          ]}
        >
          <Ionicons
            name={sub.done ? 'checkmark-circle' : 'time-outline'}
            size={22}
            color={sub.done ? colors.success : colors.warning}
          />
          <View style={{ flex: 1 }}>
            <Text style={[typography.bodyMedium, { color: colors.text }]}>{sub.student}</Text>
            <Text style={[typography.caption, { color: colors.textSecondary }]}>
              {sub.status} · {sub.time}
            </Text>
          </View>
        </View>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    borderWidth: 1,
  },
});
