import React from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { BottomTabNavigationProp } from '@react-navigation/bottom-tabs';
import { CompositeNavigationProp, useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { Ionicons } from '@expo/vector-icons';

import { SAMPLE_ASSIGNMENTS } from '../data/sampleAssignments';
import { useAppTheme } from '../theme';
import { RootStackParamList, StudentTabParamList } from '../types';

type DashboardNavProp = CompositeNavigationProp<
  BottomTabNavigationProp<StudentTabParamList, 'Dashboard'>,
  NativeStackNavigationProp<RootStackParamList>
>;

export function DashboardScreen() {
  const { colors, spacing, radius, typography, primaryTapHeight } = useAppTheme();
  const navigation = useNavigation<DashboardNavProp>();

  const pendingCount = SAMPLE_ASSIGNMENTS.filter((a) => a.status !== 'completed').length;
  const completedCount = SAMPLE_ASSIGNMENTS.filter((a) => a.status === 'completed').length;
  const highPriorityCount = SAMPLE_ASSIGNMENTS.filter(
    (a) => a.priority === 'high' && a.status !== 'completed'
  ).length;
  const upcoming = SAMPLE_ASSIGNMENTS.filter((a) => a.status !== 'completed').slice(0, 3);

  return (
    <ScrollView
      style={{ flex: 1, backgroundColor: colors.background }}
      contentContainerStyle={{ padding: spacing.lg, gap: spacing.lg }}
    >
      <View
        style={[
          styles.heroCard,
          {
            backgroundColor: colors.primarySoft,
            borderRadius: radius.xl,
            padding: spacing.xl,
          },
        ]}
      >
        <Text style={[typography.label, { color: colors.warning }]}>HOMEWORKHIVE</Text>
        <Text style={[typography.title, { color: colors.text, marginTop: spacing.xs }]}>
          Stay ahead of your deadlines
        </Text>
        <Text style={[typography.body, { color: colors.textSecondary, marginTop: spacing.sm }]}>
          You have {pendingCount} active assignments and {highPriorityCount} high-priority tasks.
        </Text>
        <Pressable
          onPress={() => navigation.navigate('Homework')}
          accessibilityRole="button"
          accessibilityLabel="Open Homework"
          style={[
            styles.ctaButton,
            {
              minHeight: primaryTapHeight,
              backgroundColor: colors.primary,
              borderRadius: radius.md,
              marginTop: spacing.lg,
              paddingVertical: spacing.sm + 2,
              paddingHorizontal: spacing.xl,
            },
          ]}
        >
          <Text style={[typography.button, { color: colors.primaryText }]}>Open Homework</Text>
          <Ionicons name="arrow-forward" size={20} color={colors.primaryText} />
        </Pressable>
      </View>

      <View style={styles.statsRow}>
        {[
          { label: 'Active', value: pendingCount, color: colors.primary },
          { label: 'High Priority', value: highPriorityCount, color: colors.danger },
          { label: 'Done', value: completedCount, color: colors.success },
        ].map((stat) => (
          <View
            key={stat.label}
            style={[
              styles.statCard,
              {
                backgroundColor: colors.surface,
                borderColor: colors.border,
                borderRadius: radius.lg,
                padding: spacing.md,
              },
            ]}
          >
            <Text style={[typography.title, { color: stat.color }]}>{stat.value}</Text>
            <Text style={[typography.caption, { color: colors.textSecondary, marginTop: spacing.xs }]}>
              {stat.label}
            </Text>
          </View>
        ))}
      </View>

      <View style={{ gap: spacing.sm }}>
        <View style={styles.sectionHeader}>
          <Text style={[typography.heading, { color: colors.text }]}>Up Next</Text>
          <Pressable onPress={() => navigation.navigate('Schedule')}>
            <Text style={[typography.caption, { color: colors.primary, fontWeight: '600' }]}>
              View Schedule
            </Text>
          </Pressable>
        </View>

        {upcoming.map((item) => (
          <Pressable
            key={item.id}
            onPress={() => navigation.navigate('AssignmentDetail', { assignmentId: item.id })}
            style={[
              styles.itemCard,
              {
                backgroundColor: colors.surface,
                borderColor: colors.border,
                borderRadius: radius.lg,
                padding: spacing.lg,
              },
            ]}
          >
            <View style={[styles.subjectDot, { backgroundColor: item.subject.color }]} />
            <View style={{ flex: 1 }}>
              <Text style={[typography.bodyMedium, { color: colors.text }]}>{item.title}</Text>
              <Text style={[typography.caption, { color: colors.textSecondary, marginTop: 2 }]}>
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
  heroCard: {
    alignItems: 'flex-start',
  },
  ctaButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  statsRow: {
    flexDirection: 'row',
    gap: 10,
  },
  statCard: {
    flex: 1,
    borderWidth: 1,
    alignItems: 'center',
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  itemCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    borderWidth: 1,
  },
  subjectDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
  },
});
