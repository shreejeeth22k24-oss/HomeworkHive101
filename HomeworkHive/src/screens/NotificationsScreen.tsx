import React from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

import { EmptyState } from '../components';
import { useData } from '../context';
import { useAppTheme } from '../theme';
import { isAssignmentDueToday, isAssignmentOverdue } from '../utils/homeworkLogic';

interface AlertItem {
  id: string;
  title: string;
  body: string;
  icon: keyof typeof Ionicons.glyphMap;
  tone: 'danger' | 'warning' | 'primary' | 'success';
}

export function NotificationsScreen() {
  const { assignments, redemptions, rewards, messages } = useData();
  const { colors, spacing, radius, typography } = useAppTheme();

  const alerts: AlertItem[] = [];

  for (const a of assignments) {
    if (isAssignmentOverdue(a)) {
      alerts.push({
        id: `ov-${a.id}`,
        title: `Gentle nudge: ${a.title}`,
        body: `This ${a.subject.name} task was due ${a.dueLabel}. A quick check-in can help wrap it up.`,
        icon: 'alert-circle-outline',
        tone: 'danger',
      });
    } else if (isAssignmentDueToday(a)) {
      alerts.push({
        id: `td-${a.id}`,
        title: `Due today: ${a.title}`,
        body: `${a.subject.name} · ${a.dueLabel}`,
        icon: 'time-outline',
        tone: 'warning',
      });
    }
  }

  for (const r of redemptions.filter((x) => x.status === 'pending')) {
    const rw = rewards.find((x) => x.id === r.rewardId);
    alerts.push({
      id: `red-${r.id}`,
      title: `Reward request: ${rw?.title ?? 'Reward'}`,
      body: `Waiting for review (${r.pointsSpent} stars).`,
      icon: 'gift-outline',
      tone: 'primary',
    });
  }

  if (messages.length > 0) {
    const latest = messages[messages.length - 1];
    alerts.push({
      id: `msg-${latest.id}`,
      title: 'New parent–teacher message',
      body: latest.body,
      icon: 'chatbubble-ellipses-outline',
      tone: 'success',
    });
  }

  return (
    <ScrollView
      style={{ flex: 1, backgroundColor: colors.background }}
      contentContainerStyle={{ padding: spacing.lg, gap: spacing.md }}
    >
      {alerts.length === 0 ? (
        <EmptyState
          icon="notifications-off-outline"
          title="All quiet for now"
          message="No upcoming nudges or pending requests."
        />
      ) : (
        alerts.map((item) => (
          <View
            key={item.id}
            style={[
              styles.card,
              {
                backgroundColor: colors.surface,
                borderColor: colors.border,
                borderRadius: radius.md,
                padding: spacing.lg,
              },
            ]}
          >
            <Ionicons name={item.icon} size={24} color={colors[item.tone]} />
            <View style={{ flex: 1, gap: 2 }}>
              <Text style={[typography.bodyMedium, { color: colors.text }]}>{item.title}</Text>
              <Text style={[typography.caption, { color: colors.textSecondary }]}>{item.body}</Text>
            </View>
          </View>
        ))
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  card: { flexDirection: 'row', alignItems: 'flex-start', gap: 12, borderWidth: 1 },
});
