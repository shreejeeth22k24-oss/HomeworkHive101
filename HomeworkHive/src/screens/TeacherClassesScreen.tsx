import React from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { Ionicons } from '@expo/vector-icons';

import { SAMPLE_ASSIGNMENTS } from '../data/sampleAssignments';
import { accessibleButtonProps, useAppTheme } from '../theme';
import { RootStackParamList } from '../types';

const CLASSES = [
  { id: 'c-1', name: 'Grade 7A · Mathematics', students: 28, pendingReviews: 4 },
  { id: 'c-2', name: 'Grade 7B · Physics', students: 26, pendingReviews: 2 },
];

export function TeacherClassesScreen() {
  const { colors, spacing, radius, typography, primaryTapHeight, tapTargets } = useAppTheme();
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();

  return (
    <ScrollView
      style={{ flex: 1, backgroundColor: colors.background }}
      contentContainerStyle={{ padding: spacing.lg, gap: spacing.lg }}
    >
      <Pressable
        onPress={() => navigation.navigate('CreateAssignment')}
        {...accessibleButtonProps('Create new assignment')}
        style={[
          styles.createBtn,
          {
            minHeight: primaryTapHeight,
            backgroundColor: colors.primary,
            borderRadius: radius.md,
          },
        ]}
      >
        <Ionicons name="add-circle-outline" size={22} color={colors.primaryText} />
        <Text style={[typography.button, { color: colors.primaryText }]}>New Assignment</Text>
      </Pressable>

      <View style={{ gap: spacing.sm }}>
        <Text style={[typography.heading, { color: colors.text }]}>My Classes</Text>
        {CLASSES.map((cls) => (
          <View
            key={cls.id}
            style={[
              styles.card,
              {
                backgroundColor: colors.surface,
                borderColor: colors.border,
                borderRadius: radius.md,
                padding: spacing.lg,
              },
            ]}
          >
            <Text style={[typography.bodyMedium, { color: colors.text }]}>{cls.name}</Text>
            <Text style={[typography.caption, { color: colors.textSecondary, marginTop: 2 }]}>
              {cls.students} students · {cls.pendingReviews} submissions to review
            </Text>
          </View>
        ))}
      </View>

      <View style={{ gap: spacing.sm }}>
        <Text style={[typography.heading, { color: colors.text }]}>Quick Review</Text>
        {SAMPLE_ASSIGNMENTS.slice(0, 3).map((item) => (
          <Pressable
            key={item.id}
            onPress={() => navigation.navigate('SubmissionReview', { assignmentId: item.id })}
            style={[
              styles.row,
              {
                minHeight: tapTargets.listRow,
                backgroundColor: colors.surface,
                borderColor: colors.border,
                borderRadius: radius.md,
                padding: spacing.md,
              },
            ]}
          >
            <View style={{ flex: 1 }}>
              <Text style={[typography.bodyMedium, { color: colors.text }]}>{item.title}</Text>
              <Text style={[typography.caption, { color: colors.textSecondary }]}>
                {item.subject.name} · {item.dueLabel}
              </Text>
            </View>
            <Ionicons name="chevron-forward" size={18} color={colors.textSecondary} />
          </Pressable>
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  createBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  card: { borderWidth: 1 },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    borderWidth: 1,
  },
});
