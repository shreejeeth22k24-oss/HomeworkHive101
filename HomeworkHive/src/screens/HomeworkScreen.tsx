import React, { useMemo, useState } from 'react';
import { FlatList, Pressable, StyleSheet, Text, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { Ionicons } from '@expo/vector-icons';

import { SAMPLE_ASSIGNMENTS } from '../data/sampleAssignments';
import { getAssignmentA11yLabel, useAppTheme } from '../theme';
import { Assignment, RootStackParamList } from '../types';

type Filter = 'all' | 'pending' | 'completed';

export function HomeworkScreen() {
  const { colors, spacing, radius, typography, tapTargets, hitSlop } = useAppTheme();
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const [assignments, setAssignments] = useState<Assignment[]>(SAMPLE_ASSIGNMENTS);
  const [filter, setFilter] = useState<Filter>('all');

  const filtered = useMemo(() => {
    if (filter === 'pending') return assignments.filter((a) => a.status !== 'completed');
    if (filter === 'completed') return assignments.filter((a) => a.status === 'completed');
    return assignments;
  }, [assignments, filter]);

  const toggleComplete = (id: string) => {
    setAssignments((prev) =>
      prev.map((item) =>
        item.id === id
          ? { ...item, status: item.status === 'completed' ? 'pending' : 'completed' }
          : item
      )
    );
  };

  const renderPriorityBadge = (priority: Assignment['priority']) => {
    const map = {
      high: { bg: colors.dangerSoft, fg: colors.danger, label: 'High' },
      medium: { bg: colors.warningSoft, fg: colors.warning, label: 'Medium' },
      low: { bg: colors.successSoft, fg: colors.success, label: 'Low' },
    }[priority];

    return (
      <View style={[styles.badge, { backgroundColor: map.bg, borderRadius: radius.pill }]}>
        <Text style={[typography.label, { color: map.fg }]}>{map.label}</Text>
      </View>
    );
  };

  return (
    <View style={{ flex: 1, backgroundColor: colors.background }}>
      <View style={[styles.filterRow, { paddingHorizontal: spacing.lg, paddingTop: spacing.lg }]}>
        {(['all', 'pending', 'completed'] as Filter[]).map((key) => {
          const active = filter === key;
          return (
            <Pressable
              key={key}
              onPress={() => setFilter(key)}
              hitSlop={hitSlop.sm}
              accessibilityRole="button"
              accessibilityState={{ selected: active }}
              style={[
                styles.chip,
                {
                  minHeight: tapTargets.chip,
                  justifyContent: 'center',
                  backgroundColor: active ? colors.primary : colors.surface,
                  borderColor: active ? colors.primary : colors.border,
                  borderRadius: radius.pill,
                },
              ]}
            >
              <Text
                style={[
                  typography.label,
                  { color: active ? colors.primaryText : colors.textSecondary },
                ]}
              >
                {key === 'all' ? 'All' : key === 'pending' ? 'Active' : 'Completed'}
              </Text>
            </Pressable>
          );
        })}
      </View>

      <FlatList
        data={filtered}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ padding: spacing.lg, gap: spacing.md }}
        ListEmptyComponent={
          <Text style={[typography.body, { color: colors.textSecondary, textAlign: 'center', marginTop: 40 }]}>
            No assignments in this filter.
          </Text>
        }
        renderItem={({ item }) => {
          const done = item.status === 'completed';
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
              <Pressable
                onPress={() => toggleComplete(item.id)}
                hitSlop={hitSlop.md}
                accessibilityRole="checkbox"
                accessibilityState={{ checked: done }}
                accessibilityLabel={getAssignmentA11yLabel(item.title, item.subject.name, item.dueLabel, done)}
              >
                <Ionicons
                  name={done ? 'checkmark-circle' : 'ellipse-outline'}
                  size={24}
                  color={done ? colors.success : colors.textSecondary}
                />
              </Pressable>
              <Pressable
                style={{ flex: 1 }}
                onPress={() => navigation.navigate('AssignmentDetail', { assignmentId: item.id })}
              >
                <Text
                  style={[
                    typography.bodyMedium,
                    {
                      color: done ? colors.textSecondary : colors.text,
                      textDecorationLine: done ? 'line-through' : 'none',
                    },
                  ]}
                >
                  {item.title}
                </Text>
                <Text style={[typography.caption, { color: colors.textSecondary, marginTop: 2 }]}>
                  {item.subject.name} · {item.dueLabel}
                </Text>
                {item.notes ? (
                  <Text style={[typography.caption, { color: colors.textSecondary, marginTop: 6 }]}>
                    {item.notes}
                  </Text>
                ) : null}
              </Pressable>
              {renderPriorityBadge(item.priority)}
            </View>
          );
        }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  filterRow: {
    flexDirection: 'row',
    gap: 8,
  },
  chip: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderWidth: 1,
  },
  card: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 12,
    borderWidth: 1,
  },
  badge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
  },
});
