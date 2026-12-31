import React, { useMemo } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';

import { SAMPLE_ASSIGNMENTS } from '../data/sampleAssignments';
import { useAppTheme } from '../theme';
import { Assignment } from '../types';

export function ScheduleScreen() {
  const { colors, spacing, radius, typography } = useAppTheme();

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
            <View
              key={item.id}
              style={[
                styles.row,
                {
                  backgroundColor: colors.surface,
                  borderColor: colors.border,
                  borderLeftColor: item.subject.color,
                  borderRadius: radius.md,
                  padding: spacing.lg,
                },
              ]}
            >
              <Text style={[typography.bodyMedium, { color: colors.text }]}>{item.title}</Text>
              <Text style={[typography.caption, { color: colors.textSecondary, marginTop: 2 }]}>
                {item.subject.name} · {item.dueLabel}
              </Text>
            </View>
          ))}
        </View>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  row: {
    borderWidth: 1,
    borderLeftWidth: 4,
  },
});
