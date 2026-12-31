import React from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { CompositeNavigationProp, useNavigation } from '@react-navigation/native';
import { BottomTabNavigationProp } from '@react-navigation/bottom-tabs';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { Ionicons } from '@expo/vector-icons';

import { EmptyState, LoadingSkeleton } from '../components';
import { useAuth, useData } from '../context';
import { useAppTheme } from '../theme';
import { RootStackParamList, StudentTabParamList } from '../types';
import {
  computeAssignmentSummary,
  isAssignmentDueToday,
  isAssignmentOverdue,
} from '../utils/homeworkLogic';

type DashboardNavProp = CompositeNavigationProp<
  BottomTabNavigationProp<StudentTabParamList, 'Dashboard'>,
  NativeStackNavigationProp<RootStackParamList>
>;

export function DashboardScreen() {
  const { user } = useAuth();
  const { ready, assignments, getStudentProfile, toggleAssignmentComplete } = useData();
  const { colors, spacing, radius, typography, primaryTapHeight, tapTargets } = useAppTheme();
  const navigation = useNavigation<DashboardNavProp>();

  if (!ready) return <LoadingSkeleton rows={4} />;

  const profile = getStudentProfile(user?.id ?? 'u-student-1');
  const points = profile?.rewardPoints ?? 0;
  const streak = profile?.streakDays ?? 0;
  const summary = computeAssignmentSummary(assignments);

  const overdueTasks = assignments.filter((a) => isAssignmentOverdue(a));
  const todayTasks = assignments.filter((a) => isAssignmentDueToday(a));
  const focusTasks = [...overdueTasks, ...todayTasks];

  return (
    <ScrollView
      style={{ flex: 1, backgroundColor: colors.background }}
      contentContainerStyle={{ padding: spacing.lg, gap: spacing.lg }}
    >
      <View style={styles.greetingRow}>
        <View style={{ flex: 1 }}>
          <Text style={[typography.label, { color: colors.primary }]}>TODAY’S FOCUS</Text>
          <Text style={[typography.title, { color: colors.text }]}>
            Hi, {(user?.name ?? 'Friend').split(' ')[0]} {profile?.avatarEmoji ?? '🐝'}
          </Text>
        </View>
        <Pressable
          onPress={() => navigation.navigate('Notifications')}
          accessibilityLabel="Open gentle alerts"
          style={[styles.iconBtn, { backgroundColor: colors.surface, borderColor: colors.border, borderRadius: radius.pill }]}
        >
          <Ionicons name="notifications-outline" size={22} color={colors.text} />
        </Pressable>
      </View>

      <View style={styles.statsRow}>
        <View style={[styles.statCard, { backgroundColor: colors.primarySoft, borderRadius: radius.lg, padding: spacing.md }]}>
          <Text style={{ fontSize: 22 }}>⭐</Text>
          <Text style={[typography.title, { color: colors.warning }]}>{points}</Text>
          <Text style={[typography.caption, { color: colors.textSecondary }]}>Stars</Text>
        </View>
        <View style={[styles.statCard, { backgroundColor: colors.secondarySoft, borderRadius: radius.lg, padding: spacing.md }]}>
          <Text style={{ fontSize: 22 }}>🔥</Text>
          <Text style={[typography.title, { color: colors.secondary }]}>{streak}d</Text>
          <Text style={[typography.caption, { color: colors.textSecondary }]}>Streak</Text>
        </View>
        <View style={[styles.statCard, { backgroundColor: colors.successSoft, borderRadius: radius.lg, padding: spacing.md }]}>
          <Text style={{ fontSize: 22 }}>✅</Text>
          <Text style={[typography.title, { color: colors.success }]}>{summary.completed}</Text>
          <Text style={[typography.caption, { color: colors.textSecondary }]}>Done</Text>
        </View>
      </View>

      <View style={{ flexDirection: 'row', gap: spacing.sm }}>
        <Pressable
          onPress={() => navigation.navigate('AssignmentForm')}
          style={[styles.actionBtn, { minHeight: primaryTapHeight, backgroundColor: colors.primary, borderRadius: radius.md }]}
        >
          <Ionicons name="add-circle-outline" size={20} color={colors.primaryText} />
          <Text style={[typography.button, { color: colors.primaryText }]}>Add Task</Text>
        </Pressable>
        <Pressable
          onPress={() => navigation.navigate('Rewards')}
          style={[styles.actionBtn, { minHeight: primaryTapHeight, backgroundColor: colors.surface, borderColor: colors.border, borderWidth: 1, borderRadius: radius.md }]}
        >
          <Ionicons name="gift-outline" size={20} color={colors.primary} />
          <Text style={[typography.button, { color: colors.text }]}>Rewards</Text>
        </Pressable>
      </View>

      <View style={{ gap: spacing.sm }}>
        <View style={styles.sectionHeader}>
          <Text style={[typography.heading, { color: colors.text }]}>
            Due Today & Overdue ({focusTasks.length})
          </Text>
          <Pressable onPress={() => navigation.navigate('Homework')}>
            <Text style={[typography.caption, { color: colors.primary, fontWeight: '700' }]}>See all</Text>
          </Pressable>
        </View>

        {focusTasks.length === 0 ? (
          <EmptyState
            icon="trophy-outline"
            title="All caught up!"
            message="No overdue tasks or items due today. Great job staying ahead!"
          />
        ) : (
          focusTasks.map((item) => {
            const overdue = isAssignmentOverdue(item);
            return (
              <View
                key={item.id}
                style={[
                  styles.taskRow,
                  {
                    minHeight: tapTargets.listRow,
                    backgroundColor: colors.surface,
                    borderColor: overdue ? colors.danger : colors.border,
                    borderRadius: radius.lg,
                    padding: spacing.md,
                  },
                ]}
              >
                <Pressable
                  onPress={() => toggleAssignmentComplete(item.id)}
                  hitSlop={10}
                  accessibilityRole="checkbox"
                  accessibilityState={{ checked: item.status === 'completed' }}
                >
                  <Ionicons name="ellipse-outline" size={26} color={overdue ? colors.danger : colors.primary} />
                </Pressable>
                <Pressable
                  style={{ flex: 1 }}
                  onPress={() => navigation.navigate('AssignmentDetail', { assignmentId: item.id })}
                >
                  <Text style={[typography.bodyMedium, { color: colors.text }]}>{item.title}</Text>
                  <Text style={[typography.caption, { color: overdue ? colors.danger : colors.textSecondary }]}>
                    {item.subject.name} · {item.dueLabel} · +{item.points ?? 10}⭐
                  </Text>
                </Pressable>
                <Ionicons name="chevron-forward" size={18} color={colors.textSecondary} />
              </View>
            );
          })
        )}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  greetingRow: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  iconBtn: { width: 48, height: 48, alignItems: 'center', justifyContent: 'center', borderWidth: 1 },
  statsRow: { flexDirection: 'row', gap: 10 },
  statCard: { flex: 1, alignItems: 'center', gap: 2 },
  actionBtn: { flex: 1, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8 },
  sectionHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  taskRow: { flexDirection: 'row', alignItems: 'center', gap: 12, borderWidth: 1 },
});
