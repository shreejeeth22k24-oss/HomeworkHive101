import React from 'react';
import { Alert, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

import { EmptyState } from '../components';
import { useAuth, useData } from '../context';
import { useAppTheme } from '../theme';
import { canRedeemReward } from '../utils/homeworkLogic';

export function RewardsCatalogScreen() {
  const { user } = useAuth();
  const { rewards, redemptions, getStudentProfile, requestRewardRedemption } = useData();
  const { colors, spacing, radius, typography, primaryTapHeight } = useAppTheme();

  const studentId = user?.id ?? 'u-student-1';
  const student = getStudentProfile(studentId);
  const points = student?.rewardPoints ?? 0;

  const myRedemptions = redemptions.filter((r) => r.studentId === studentId);

  const handleRequest = (rewardId: string) => {
    const res = requestRewardRedemption(rewardId, studentId);
    if (!res.ok) Alert.alert('Not enough stars yet', res.message);
  };

  return (
    <ScrollView
      style={{ flex: 1, backgroundColor: colors.background }}
      contentContainerStyle={{ padding: spacing.lg, gap: spacing.lg }}
    >
      <View style={[styles.hero, { backgroundColor: colors.primarySoft, borderRadius: radius.xl, padding: spacing.xl }]}>
        <Text style={{ fontSize: 32 }}>⭐</Text>
        <View>
          <Text style={[typography.label, { color: colors.warning }]}>YOUR STARS BALANCE</Text>
          <Text style={[typography.display, { color: colors.text }]}>{points} stars</Text>
        </View>
      </View>

      <View style={{ gap: spacing.sm }}>
        <Text style={[typography.heading, { color: colors.text }]}>Available Rewards</Text>
        {rewards.filter((r) => r.isActive).length === 0 ? (
          <EmptyState icon="gift-outline" title="No rewards yet" message="Ask your parent to add rewards you can work toward!" />
        ) : (
          rewards
            .filter((r) => r.isActive)
            .map((reward) => {
              const affordable = canRedeemReward(points, reward.costPoints);
              return (
                <View key={reward.id} style={[styles.card, { backgroundColor: colors.surface, borderColor: colors.border, borderRadius: radius.lg, padding: spacing.lg, gap: spacing.sm }]}>
                  <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
                    <View style={[styles.iconWrap, { backgroundColor: colors.secondarySoft, borderRadius: radius.md }]}>
                      <Ionicons name={(reward.icon as keyof typeof Ionicons.glyphMap) ?? 'gift-outline'} size={24} color={colors.secondary} />
                    </View>
                    <View style={{ flex: 1 }}>
                      <Text style={[typography.bodyMedium, { color: colors.text }]}>{reward.title}</Text>
                      {reward.description ? (
                        <Text style={[typography.caption, { color: colors.textSecondary }]}>{reward.description}</Text>
                      ) : null}
                    </View>
                    <Text style={[typography.heading, { color: colors.primary }]}>{reward.costPoints}⭐</Text>
                  </View>
                  <Pressable
                    onPress={() => handleRequest(reward.id)}
                    style={[
                      styles.btn,
                      {
                        minHeight: primaryTapHeight,
                        backgroundColor: affordable ? colors.primary : colors.surfaceMuted,
                        borderRadius: radius.md,
                      },
                    ]}
                  >
                    <Text style={[typography.button, { color: affordable ? colors.primaryText : colors.textSecondary }]}>
                      {affordable ? 'Request Reward' : `Need ${reward.costPoints - points} more stars`}
                    </Text>
                  </Pressable>
                </View>
              );
            })
        )}
      </View>

      {myRedemptions.length > 0 ? (
        <View style={{ gap: spacing.sm }}>
          <Text style={[typography.heading, { color: colors.text }]}>My Requests</Text>
          {myRedemptions.map((req) => {
            const reward = rewards.find((r) => r.id === req.rewardId);
            const badgeColor =
              req.status === 'approved' ? colors.success : req.status === 'rejected' ? colors.danger : colors.warning;
            return (
              <View key={req.id} style={[styles.reqRow, { backgroundColor: colors.surface, borderColor: colors.border, borderRadius: radius.md, padding: spacing.md }]}>
                <View style={{ flex: 1 }}>
                  <Text style={[typography.bodyMedium, { color: colors.text }]}>{reward?.title ?? 'Reward'}</Text>
                  <Text style={[typography.caption, { color: colors.textSecondary }]}>{req.pointsSpent} stars</Text>
                </View>
                <Text style={[typography.label, { color: badgeColor, textTransform: 'capitalize' }]}>{req.status}</Text>
              </View>
            );
          })}
        </View>
      ) : null}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  hero: { flexDirection: 'row', alignItems: 'center', gap: 16 },
  card: { borderWidth: 1 },
  iconWrap: { width: 46, height: 46, alignItems: 'center', justifyContent: 'center' },
  btn: { alignItems: 'center', justifyContent: 'center' },
  reqRow: { flexDirection: 'row', alignItems: 'center', borderWidth: 1 },
});
