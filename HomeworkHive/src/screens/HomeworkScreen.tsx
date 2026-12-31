import React, { useMemo, useState } from 'react';
import { FlatList, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { Ionicons } from '@expo/vector-icons';

import { EmptyState, ProgressBar } from '../components';
import { useAuth, useData } from '../context';
import { getAssignmentA11yLabel, useAppTheme } from '../theme';
import { Assignment, AssignmentPriority, RootStackParamList } from '../types';
import {
  AssignmentFilterStatus,
  calculateSubtaskProgress,
  filterAndSortAssignments,
  isAssignmentOverdue,
} from '../utils/homeworkLogic';

const STATUS_OPTIONS: { key: AssignmentFilterStatus; label: string }[] = [
  { key: 'all', label: 'All' },
  { key: 'pending', label: 'Pending' },
  { key: 'in_progress', label: 'In Progress' },
  { key: 'overdue', label: 'Overdue' },
  { key: 'completed', label: 'Completed' },
];

const PRIORITY_OPTIONS: { key: AssignmentPriority | 'all'; label: string }[] = [
  { key: 'all', label: 'Any Priority' },
  { key: 'high', label: 'High' },
  { key: 'medium', label: 'Medium' },
  { key: 'low', label: 'Low' },
];

export function HomeworkScreen() {
  const { user } = useAuth();
  const { assignments, subjects, getSubtasksForAssignment, toggleAssignmentComplete } = useData();
  const { colors, spacing, radius, typography, tapTargets, hitSlop } = useAppTheme();
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();

  const [subjectFilter, setSubjectFilter] = useState<string>('all');
  const [statusFilter, setStatusFilter] = useState<AssignmentFilterStatus>('all');
  const [priorityFilter, setPriorityFilter] = useState<AssignmentPriority | 'all'>('all');
  const [sortByDue, setSortByDue] = useState<'asc' | 'desc'>('asc');

  const filtered = useMemo(
    () =>
      filterAndSortAssignments(assignments, {
        subjectId: subjectFilter,
        status: statusFilter,
        priority: priorityFilter,
        sortByDue,
      }),
    [assignments, subjectFilter, statusFilter, priorityFilter, sortByDue]
  );

  const canAdd = user?.role === 'student' || user?.role === 'teacher';

  const renderBadge = (item: Assignment) => {
    const overdue = isAssignmentOverdue(item);
    if (overdue) {
      return (
        <View style={[styles.badge, { backgroundColor: colors.dangerSoft, borderRadius: radius.pill }]}>
          <Text style={[typography.badge, { color: colors.danger }]}>Overdue</Text>
        </View>
      );
    }
    const map = {
      high: { bg: colors.dangerSoft, fg: colors.danger, label: 'High' },
      medium: { bg: colors.warningSoft, fg: colors.warning, label: 'Med' },
      low: { bg: colors.successSoft, fg: colors.success, label: 'Low' },
    }[item.priority];
    return (
      <View style={[styles.badge, { backgroundColor: map.bg, borderRadius: radius.pill }]}>
        <Text style={[typography.badge, { color: map.fg }]}>{map.label}</Text>
      </View>
    );
  };

  return (
    <View style={{ flex: 1, backgroundColor: colors.background }}>
      <View style={{ paddingTop: spacing.md, gap: spacing.sm }}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ paddingHorizontal: spacing.lg, gap: 8 }}>
          {STATUS_OPTIONS.map((opt) => {
            const active = statusFilter === opt.key;
            return (
              <Pressable
                key={opt.key}
                onPress={() => setStatusFilter(opt.key)}
                style={[styles.chip, { minHeight: 40, backgroundColor: active ? colors.primary : colors.surface, borderColor: active ? colors.primary : colors.border, borderRadius: radius.pill }]}
              >
                <Text style={[typography.label, { color: active ? colors.primaryText : colors.textSecondary }]}>{opt.label}</Text>
              </Pressable>
            );
          })}
        </ScrollView>

        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ paddingHorizontal: spacing.lg, gap: 8 }}>
          <Pressable
            onPress={() => setSubjectFilter('all')}
            style={[styles.chip, { minHeight: 36, backgroundColor: subjectFilter === 'all' ? colors.secondarySoft : colors.surface, borderColor: subjectFilter === 'all' ? colors.secondary : colors.border, borderRadius: radius.pill }]}
          >
            <Text style={[typography.caption, { color: subjectFilter === 'all' ? colors.secondary : colors.textSecondary, fontWeight: '600' }]}>All Subjects</Text>
          </Pressable>
          {subjects.map((s) => {
            const active = subjectFilter === s.id;
            return (
              <Pressable
                key={s.id}
                onPress={() => setSubjectFilter(s.id)}
                style={[styles.chip, { minHeight: 36, backgroundColor: active ? s.color + '22' : colors.surface, borderColor: active ? s.color : colors.border, borderRadius: radius.pill }]}
              >
                <Text style={[typography.caption, { color: active ? s.color : colors.textSecondary, fontWeight: '600' }]}>{s.name}</Text>
              </Pressable>
            );
          })}
        </ScrollView>

        <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: spacing.lg }}>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 6 }}>
            {PRIORITY_OPTIONS.map((p) => {
              const active = priorityFilter === p.key;
              return (
                <Pressable
                  key={p.key}
                  onPress={() => setPriorityFilter(p.key)}
                  style={[styles.smallChip, { backgroundColor: active ? colors.primarySoft : 'transparent', borderRadius: radius.sm }]}
                >
                  <Text style={[typography.caption, { color: active ? colors.primary : colors.textSecondary, fontWeight: active ? '700' : '400' }]}>{p.label}</Text>
                </Pressable>
              );
            })}
          </ScrollView>

          <Pressable
            onPress={() => setSortByDue((prev) => (prev === 'asc' ? 'desc' : 'asc'))}
            style={{ flexDirection: 'row', alignItems: 'center', gap: 4, minHeight: 36, paddingLeft: 8 }}
          >
            <Ionicons name="swap-vertical" size={16} color={colors.primary} />
            <Text style={[typography.caption, { color: colors.primary, fontWeight: '600' }]}>
              {sortByDue === 'asc' ? 'Soonest' : 'Latest'}
            </Text>
          </Pressable>
        </View>
      </View>

      <FlatList
        data={filtered}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ padding: spacing.lg, gap: spacing.md, paddingBottom: 96 }}
        ListEmptyComponent={
          <EmptyState
            icon="checkmark-done-circle-outline"
            title="Nothing matches these filters"
            message="Try switching status or subject filters to see more assignments."
          />
        }
        renderItem={({ item }) => {
          const done = item.status === 'completed';
          const subs = getSubtasksForAssignment(item.id);
          const progress = calculateSubtaskProgress(subs);

          return (
            <View
              style={[
                styles.card,
                {
                  minHeight: tapTargets.listRow,
                  backgroundColor: colors.surface,
                  borderColor: colors.border,
                  borderRadius: radius.lg,
                  padding: spacing.lg,
                },
              ]}
            >
              <View style={{ flexDirection: 'row', alignItems: 'flex-start', gap: 12 }}>
                <Pressable
                  onPress={() => toggleAssignmentComplete(item.id)}
                  hitSlop={hitSlop.md}
                  accessibilityRole="checkbox"
                  accessibilityState={{ checked: done }}
                  accessibilityLabel={getAssignmentA11yLabel(item.title, item.subject.name, item.dueLabel, done)}
                >
                  <Ionicons
                    name={done ? 'checkmark-circle' : 'ellipse-outline'}
                    size={26}
                    color={done ? colors.success : colors.textSecondary}
                  />
                </Pressable>
                <Pressable
                  style={{ flex: 1 }}
                  onPress={() => navigation.navigate('AssignmentDetail', { assignmentId: item.id })}
                >
                  <Text style={[typography.bodyMedium, { color: done ? colors.textSecondary : colors.text, textDecorationLine: done ? 'line-through' : 'none' }]}>
                    {item.title}
                  </Text>
                  <Text style={[typography.caption, { color: colors.textSecondary, marginTop: 2 }]}>
                    {item.subject.name} · {item.dueLabel} · +{item.points ?? 10}⭐
                  </Text>
                  {subs.length > 0 ? (
                    <View style={{ marginTop: 8, gap: 4 }}>
                      <ProgressBar percent={progress} height={7} />
                      <Text style={[typography.caption, { color: colors.textSecondary }]}>
                        {subs.filter((s) => s.isCompleted).length}/{subs.length} steps ({progress}%)
                      </Text>
                    </View>
                  ) : null}
                </Pressable>
                {renderBadge(item)}
              </View>
            </View>
          );
        }}
      />

      {canAdd ? (
        <Pressable
          onPress={() => navigation.navigate(user?.role === 'teacher' ? 'CreateAssignment' : 'AssignmentForm')}
          accessibilityLabel="Add new assignment"
          style={[styles.fab, { backgroundColor: colors.primary, borderRadius: radius.pill }]}
        >
          <Ionicons name="add" size={28} color={colors.primaryText} />
        </Pressable>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  chip: { paddingHorizontal: 14, borderWidth: 1, justifyContent: 'center' },
  smallChip: { paddingHorizontal: 8, paddingVertical: 6 },
  card: { borderWidth: 1 },
  badge: { paddingHorizontal: 10, paddingVertical: 4 },
  fab: {
    position: 'absolute',
    right: 20,
    bottom: 20,
    width: 58,
    height: 58,
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 6,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
  },
});
