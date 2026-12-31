import React from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { Ionicons } from '@expo/vector-icons';

import { ProgressBar } from '../components';
import { useData } from '../context';
import { useAppTheme } from '../theme';
import { RootStackParamList } from '../types';
import { calculateSubtaskProgress, isAssignmentOverdue } from '../utils/homeworkLogic';

export function ParentOversightScreen() {
  const { assignments, getSubtasksForAssignment } = useData();
  const { colors, spacing, radius, typography, tapTargets } = useAppTheme();
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();

  const overdue = assignments.filter((a) => isAssignmentOverdue(a));
  const active = assignments.filter((a) => a.status !== 'completed' && !isAssignmentOverdue(a));
  const completed = assignments.filter((a) => a.status === 'completed');

  const renderSection = (title: string, list: typeof assignments, tone: 'danger' | 'warning' | 'success') => (
    <View style={{ gap: spacing.sm }}>
      <Text style={[typography.heading, { color: colors[tone] }]}>
        {title} ({list.length})
      </Text>
      {list.length === 0 ? (
        <Text style={[typography.caption, { color: colors.textSecondary }]}>None right now.</Text>
      ) : (
        list.map((item) => {
          const subs = getSubtasksForAssignment(item.id);
          const progress = calculateSubtaskProgress(subs);
          return (
            <Pressable
              key={item.id}
              onPress={() => navigation.navigate('AssignmentDetail', { assignmentId: item.id })}
              style={[
                styles.card,
                {
                  minHeight: tapTargets.listRow,
                  backgroundColor: colors.surface,
                  borderColor: tone === 'danger' ? colors.danger : colors.border,
                  borderRadius: radius.md,
                  padding: spacing.md,
                  gap: spacing.xs,
                },
              ]}
            >
              <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
                <Text style={[typography.bodyMedium, { color: colors.text, flex: 1 }]}>{item.title}</Text>
                <Ionicons name="chevron-forward" size={18} color={colors.textSecondary} />
              </View>
              <Text style={[typography.caption, { color: colors.textSecondary }]}>
                {item.subject.name} · {item.dueLabel}
              </Text>
              {subs.length > 0 ? (
                <View style={{ marginTop: 4, gap: 4 }}>
                  <ProgressBar percent={progress} height={8} />
                  <Text style={[typography.caption, { color: colors.textSecondary }]}>
                    Project progress: {progress}% ({subs.filter((s) => s.isCompleted).length}/{subs.length} steps)
                  </Text>
                </View>
              ) : null}
            </Pressable>
          );
        })
      )}
    </View>
  );

  return (
    <ScrollView
      style={{ flex: 1, backgroundColor: colors.background }}
      contentContainerStyle={{ padding: spacing.lg, gap: spacing.lg }}
    >
      <Text style={[typography.caption, { color: colors.textSecondary }]}>
        Read-only oversight view highlighting overdue work and multi-step project progress.
      </Text>
      {renderSection('Missing / Overdue', overdue, 'danger')}
      {renderSection('Pending & In Progress', active, 'warning')}
      {renderSection('Completed', completed, 'success')}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  card: { borderWidth: 1 },
});
