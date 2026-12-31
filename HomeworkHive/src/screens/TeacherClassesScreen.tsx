import React from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { Ionicons } from '@expo/vector-icons';

import { ProgressBar } from '../components';
import { useData } from '../context';
import { accessibleButtonProps, useAppTheme } from '../theme';
import { RootStackParamList } from '../types';
import { computeAssignmentSummary, isAssignmentOverdue } from '../utils/homeworkLogic';

export function TeacherClassesScreen() {
  const { subjects, assignments } = useData();
  const { colors, spacing, radius, typography, primaryTapHeight, tapTargets } = useAppTheme();
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();

  const flaggedMissing = assignments.filter((a) => isAssignmentOverdue(a));

  return (
    <ScrollView
      style={{ flex: 1, backgroundColor: colors.background }}
      contentContainerStyle={{ padding: spacing.lg, gap: spacing.lg }}
    >
      <Pressable
        onPress={() => navigation.navigate('CreateAssignment')}
        {...accessibleButtonProps('Post class assignment')}
        style={[styles.createBtn, { minHeight: primaryTapHeight, backgroundColor: colors.primary, borderRadius: radius.md }]}
      >
        <Ionicons name="add-circle-outline" size={22} color={colors.primaryText} />
        <Text style={[typography.button, { color: colors.primaryText }]}>Post Class Assignment</Text>
      </Pressable>

      <View style={{ gap: spacing.sm }}>
        <Text style={[typography.heading, { color: colors.text }]}>My Subjects & Completion</Text>
        {subjects.map((subject) => {
          const subjectTasks = assignments.filter((a) => (a.subjectId ?? a.subject.id) === subject.id);
          const summary = computeAssignmentSummary(subjectTasks);
          return (
            <View
              key={subject.id}
              style={[styles.card, { backgroundColor: colors.surface, borderColor: colors.border, borderRadius: radius.md, padding: spacing.lg, gap: spacing.xs }]}
            >
              <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
                <Text style={[typography.bodyMedium, { color: colors.text }]}>{subject.name}</Text>
                <Text style={[typography.label, { color: subject.color }]}>{summary.completionRate}% complete</Text>
              </View>
              <ProgressBar percent={summary.completionRate} color={subject.color} height={8} />
              <Text style={[typography.caption, { color: colors.textSecondary }]}>
                {summary.total} assignments · {summary.overdue} overdue
              </Text>
            </View>
          );
        })}
      </View>

      <View style={{ gap: spacing.sm }}>
        <Text style={[typography.heading, { color: colors.danger }]}>
          Flagged Missing Work ({flaggedMissing.length})
        </Text>
        {flaggedMissing.length === 0 ? (
          <Text style={[typography.caption, { color: colors.textSecondary }]}>No overdue work flagged.</Text>
        ) : (
          flaggedMissing.map((item) => (
            <View
              key={item.id}
              style={[styles.row, { minHeight: tapTargets.listRow, backgroundColor: colors.surface, borderColor: colors.danger, borderRadius: radius.md, padding: spacing.md }]}
            >
              <Pressable
                style={{ flex: 1 }}
                onPress={() => navigation.navigate('AssignmentDetail', { assignmentId: item.id })}
              >
                <Text style={[typography.bodyMedium, { color: colors.text }]}>{item.title}</Text>
                <Text style={[typography.caption, { color: colors.danger }]}>
                  {item.subject.name} · {item.dueLabel}
                </Text>
              </Pressable>
              <Pressable
                onPress={() => navigation.navigate('Messages', { assignmentId: item.id })}
                style={[styles.msgBtn, { backgroundColor: colors.primarySoft, borderRadius: radius.sm }]}
              >
                <Ionicons name="chatbubble-outline" size={18} color={colors.primary} />
                <Text style={[typography.caption, { color: colors.primary, fontWeight: '700' }]}>Message</Text>
              </Pressable>
            </View>
          ))
        )}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  createBtn: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8 },
  card: { borderWidth: 1 },
  row: { flexDirection: 'row', alignItems: 'center', gap: 12, borderWidth: 1 },
  msgBtn: { flexDirection: 'row', alignItems: 'center', gap: 4, paddingHorizontal: 10, paddingVertical: 8 },
});
