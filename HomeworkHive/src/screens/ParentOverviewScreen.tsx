import React, { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { Ionicons } from '@expo/vector-icons';

import { useAuth, useData } from '../context';
import { useAppTheme } from '../theme';
import { RootStackParamList } from '../types';
import { computeAssignmentSummary, isAssignmentOverdue } from '../utils/homeworkLogic';

export function ParentOverviewScreen() {
  const { user } = useAuth();
  const { getLinkedStudents, assignments, redemptions, messages } = useData();
  const { colors, spacing, radius, typography, tapTargets } = useAppTheme();
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();

  const children = user ? getLinkedStudents(user.id) : [];
  const [selectedId, setSelectedId] = useState(children[0]?.id ?? 'u-student-1');
  const activeChild = children.find((c) => c.id === selectedId) ?? children[0];

  const childTasks = assignments.filter(
    (a) => !activeChild || !a.assignedToIds || a.assignedToIds.includes(activeChild.id)
  );
  const summary = computeAssignmentSummary(childTasks);
  const pendingRequests = redemptions.filter((r) => r.status === 'pending').length;

  return (
    <ScrollView
      style={{ flex: 1, backgroundColor: colors.background }}
      contentContainerStyle={{ padding: spacing.lg, gap: spacing.lg }}
    >
      <View style={styles.headerRow}>
        <View style={{ flex: 1 }}>
          <Text style={[typography.label, { color: colors.primary }]}>PARENT OVERVIEW</Text>
          <Text style={[typography.title, { color: colors.text }]}>{activeChild?.name ?? 'Your Child'}</Text>
        </View>
        <Pressable
          onPress={() => navigation.navigate('Notifications')}
          style={[styles.iconBtn, { backgroundColor: colors.surface, borderColor: colors.border, borderRadius: radius.pill }]}
        >
          <Ionicons name="notifications-outline" size={22} color={colors.text} />
        </Pressable>
      </View>

      {/* Child Switcher + Link Child */}
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 8 }}>
        {children.map((child) => {
          const active = child.id === activeChild?.id;
          return (
            <Pressable
              key={child.id}
              onPress={() => setSelectedId(child.id)}
              style={[styles.chip, { minHeight: 44, backgroundColor: active ? colors.primarySoft : colors.surface, borderColor: active ? colors.primary : colors.border, borderRadius: radius.pill }]}
            >
              <Text style={[typography.label, { color: active ? colors.primary : colors.textSecondary }]}>
                {child.avatarEmoji ?? '🐝'} {child.name}
              </Text>
            </Pressable>
          );
        })}
        <Pressable
          onPress={() => navigation.navigate('ParentLink')}
          style={[styles.chip, { minHeight: 44, backgroundColor: colors.surface, borderColor: colors.border, borderRadius: radius.pill }]}
        >
          <Ionicons name="person-add-outline" size={16} color={colors.primary} />
          <Text style={[typography.label, { color: colors.primary }]}>Link Child</Text>
        </Pressable>
      </ScrollView>

      <View style={styles.statsRow}>
        {[
          { label: 'Pending', value: summary.pending + summary.inProgress, color: colors.warning, bg: colors.warningSoft },
          { label: 'Completed', value: summary.completed, color: colors.success, bg: colors.successSoft },
          { label: 'Overdue', value: summary.overdue, color: colors.danger, bg: colors.dangerSoft },
        ].map((s) => (
          <View key={s.label} style={[styles.statCard, { backgroundColor: s.bg, borderRadius: radius.lg, padding: spacing.md }]}>
            <Text style={[typography.title, { color: s.color }]}>{s.value}</Text>
            <Text style={[typography.caption, { color: colors.textSecondary }]}>{s.label}</Text>
          </View>
        ))}
      </View>

      <View style={{ gap: spacing.sm }}>
        <Text style={[typography.heading, { color: colors.text }]}>Recent Activity</Text>
        {pendingRequests > 0 ? (
          <View style={[styles.row, { backgroundColor: colors.surface, borderColor: colors.warning, borderRadius: radius.md, padding: spacing.md }]}>
            <Ionicons name="gift-outline" size={22} color={colors.warning} />
            <Text style={[typography.body, { color: colors.text, flex: 1 }]}>
              {pendingRequests} reward redemption request{pendingRequests > 1 ? 's' : ''} waiting for your approval.
            </Text>
          </View>
        ) : null}
        {messages.slice(-1).map((m) => (
          <Pressable
            key={m.id}
            onPress={() => navigation.navigate('Messages', { assignmentId: m.assignmentId })}
            style={[styles.row, { minHeight: tapTargets.listRow, backgroundColor: colors.surface, borderColor: colors.border, borderRadius: radius.md, padding: spacing.md }]}
          >
            <Ionicons name="chatbubbles-outline" size={22} color={colors.primary} />
            <View style={{ flex: 1 }}>
              <Text style={[typography.label, { color: colors.primary }]}>Latest Message</Text>
              <Text style={[typography.caption, { color: colors.textSecondary }]} numberOfLines={2}>
                {m.body}
              </Text>
            </View>
          </Pressable>
        ))}
        {childTasks.slice(0, 3).map((item) => {
          const overdue = isAssignmentOverdue(item);
          return (
            <Pressable
              key={item.id}
              onPress={() => navigation.navigate('AssignmentDetail', { assignmentId: item.id })}
              style={[styles.row, { minHeight: tapTargets.listRow, backgroundColor: colors.surface, borderColor: colors.border, borderRadius: radius.md, padding: spacing.md }]}
            >
              <Ionicons
                name={item.status === 'completed' ? 'checkmark-circle' : overdue ? 'alert-circle' : 'time-outline'}
                size={22}
                color={item.status === 'completed' ? colors.success : overdue ? colors.danger : colors.warning}
              />
              <View style={{ flex: 1 }}>
                <Text style={[typography.bodyMedium, { color: colors.text }]}>{item.title}</Text>
                <Text style={[typography.caption, { color: colors.textSecondary }]}>
                  {item.subject.name} · {item.dueLabel}
                </Text>
              </View>
              <Ionicons name="chevron-forward" size={18} color={colors.textSecondary} />
            </Pressable>
          );
        })}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  headerRow: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  iconBtn: { width: 48, height: 48, alignItems: 'center', justifyContent: 'center', borderWidth: 1 },
  chip: { flexDirection: 'row', alignItems: 'center', gap: 6, paddingHorizontal: 14, borderWidth: 1 },
  statsRow: { flexDirection: 'row', gap: 10 },
  statCard: { flex: 1, alignItems: 'center', gap: 2 },
  row: { flexDirection: 'row', alignItems: 'center', gap: 12, borderWidth: 1 },
});
