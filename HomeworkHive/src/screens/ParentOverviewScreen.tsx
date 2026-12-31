import React from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { Ionicons } from '@expo/vector-icons';

import { useAuth } from '../context';
import { SAMPLE_ASSIGNMENTS } from '../data/sampleAssignments';
import { useAppTheme } from '../theme';
import { RootStackParamList } from '../types';

export function ParentOverviewScreen() {
  const { user } = useAuth();
  const { colors, spacing, radius, typography, tapTargets } = useAppTheme();
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();

  const completed = SAMPLE_ASSIGNMENTS.filter((a) => a.status === 'completed').length;
  const total = SAMPLE_ASSIGNMENTS.length;
  const pending = total - completed;

  return (
    <ScrollView
      style={{ flex: 1, backgroundColor: colors.background }}
      contentContainerStyle={{ padding: spacing.lg, gap: spacing.lg }}
    >
      <View
        style={[
          styles.summaryCard,
          {
            backgroundColor: colors.surface,
            borderColor: colors.border,
            borderRadius: radius.lg,
            padding: spacing.lg,
          },
        ]}
      >
        <Text style={[typography.label, { color: colors.primary }]}>PARENT OVERVIEW</Text>
        <Text style={[typography.title, { color: colors.text, marginTop: spacing.xs }]}>
          {user?.subtitle ?? 'Student Progress'}
        </Text>
        <Text style={[typography.caption, { color: colors.textSecondary, marginTop: spacing.xs }]}>
          {completed} of {total} assignments completed · {pending} remaining
        </Text>
      </View>

      <View style={{ gap: spacing.sm }}>
        <Text style={[typography.heading, { color: colors.text }]}>Assignments to Check</Text>
        {SAMPLE_ASSIGNMENTS.map((item) => {
          const done = item.status === 'completed';
          return (
            <Pressable
              key={item.id}
              onPress={() => navigation.navigate('AssignmentDetail', { assignmentId: item.id })}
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
              <Ionicons
                name={done ? 'checkmark-circle' : 'alert-circle-outline'}
                size={22}
                color={done ? colors.success : colors.warning}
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
  summaryCard: { borderWidth: 1 },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    borderWidth: 1,
  },
});
