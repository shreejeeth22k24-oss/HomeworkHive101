import React, { useMemo } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { Ionicons } from '@expo/vector-icons';

import { SAMPLE_ASSIGNMENTS } from '../data/sampleAssignments';
import { useAppTheme } from '../theme';
import { Assignment, RootStackParamList } from '../types';

export function ScheduleScreen() {
  const { colors, spacing, radius, typography, tapTargets } = useAppTheme();
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();

  const grouped = useMemo(() => {
    const map = new Map<string, Assignment[]>();
    for (const item of SAMPLE_ASSIGNMENTS) {
      const list = map.get(item.dueDate) ?? [];
      list.push(item);
      map.set(item.dueDate, list);
    }
    return Array.from(map.entries()).sort(([a], [b]) => a.localeCompare(b));
  }, []);

  return (
    <ScrollView
      style={{ flex: 1, backgroundColor: colors.background }}
      contentContainerStyle={{ padding: spacing.lg, gap: spacing.lg }}
    >
      {grouped.map(([date, items]) => (
        <View key={date} style={{ gap: spacing.sm }}>
          <Text style={[typography.label, { color: colors.textSecondary }]}>{date}</Text>
          {items.map((item) => (
            <Pressable
              key={item.id}
              onPress={() => navigation.navigate('AssignmentDetail', { assignmentId: item.id })}
              style={[
                styles.row,
                {
                  minHeight: tapTargets.listRow,
                  backgroundColor: colors.surface,
                  borderColor: colors.border,
                  borderLeftColor: item.subject.color,
                  borderRadius: radius.md,
                  padding: spacing.lg,
                },
              ]}
            >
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
    borderLeftWidth: 4,
  },
});
