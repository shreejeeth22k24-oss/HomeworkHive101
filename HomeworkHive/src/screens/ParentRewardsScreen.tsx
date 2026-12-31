import React, { useState } from 'react';
import { Alert, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';

import { useAuth, useData } from '../context';
import { useAppTheme } from '../theme';

export function ParentRewardsScreen() {
  const { user } = useAuth();
  const { rewards, redemptions, getStudentProfile, saveReward, reviewRedemption } = useData();
  const { colors, spacing, radius, typography, primaryTapHeight } = useAppTheme();

  const [title, setTitle] = useState('');
  const [cost, setCost] = useState('100');
  const [editingId, setEditingId] = useState<string | undefined>(undefined);

  const pending = redemptions.filter((r) => r.status === 'pending');

  const handleSave = () => {
    if (!title.trim()) {
      Alert.alert('Missing title', 'Enter a reward name.');
      return;
    }
    saveReward(title, Number(cost) || 50, user?.id ?? 'u-parent-1', undefined, editingId);
    setTitle('');
    setCost('100');
    setEditingId(undefined);
  };

  return (
    <ScrollView
      style={{ flex: 1, backgroundColor: colors.background }}
      contentContainerStyle={{ padding: spacing.lg, gap: spacing.lg }}
      keyboardShouldPersistTaps="handled"
    >
      <View style={{ gap: spacing.sm }}>
        <Text style={[typography.heading, { color: colors.text }]}>
          Pending Requests ({pending.length})
        </Text>
        {pending.length === 0 ? (
          <Text style={[typography.caption, { color: colors.textSecondary }]}>
            No reward requests waiting for approval.
          </Text>
        ) : (
          pending.map((req) => {
            const reward = rewards.find((r) => r.id === req.rewardId);
            const student = getStudentProfile(req.studentId);
            return (
              <View key={req.id} style={[styles.card, { backgroundColor: colors.surface, borderColor: colors.warning, borderRadius: radius.md, padding: spacing.lg, gap: spacing.sm }]}>
                <Text style={[typography.bodyMedium, { color: colors.text }]}>
                  {student?.name ?? 'Student'} wants “{reward?.title ?? 'Reward'}”
                </Text>
                <Text style={[typography.caption, { color: colors.textSecondary }]}>
                  Cost: {req.pointsSpent} stars {req.note ? `· “${req.note}”` : ''}
                </Text>
                <View style={{ flexDirection: 'row', gap: 8 }}>
                  <Pressable
                    onPress={() => reviewRedemption(req.id, 'approved', user?.id ?? 'u-parent-1')}
                    style={[styles.btn, { flex: 1, minHeight: 48, backgroundColor: colors.success, borderRadius: radius.md }]}
                  >
                    <Text style={[typography.label, { color: '#FFFFFF' }]}>Approve</Text>
                  </Pressable>
                  <Pressable
                    onPress={() => reviewRedemption(req.id, 'rejected', user?.id ?? 'u-parent-1')}
                    style={[styles.btn, { flex: 1, minHeight: 48, backgroundColor: colors.dangerSoft, borderRadius: radius.md }]}
                  >
                    <Text style={[typography.label, { color: colors.danger }]}>Decline</Text>
                  </Pressable>
                </View>
              </View>
            );
          })
        )}
      </View>

      <View style={[styles.card, { backgroundColor: colors.surface, borderColor: colors.border, borderRadius: radius.lg, padding: spacing.lg, gap: spacing.sm }]}>
        <Text style={[typography.heading, { color: colors.text }]}>
          {editingId ? 'Edit Reward' : 'Create Reward'}
        </Text>
        <TextInput
          value={title}
          onChangeText={setTitle}
          placeholder="Reward title (e.g., Extra Park Time)"
          placeholderTextColor={colors.textSecondary}
          style={[styles.input, typography.body, { minHeight: primaryTapHeight, backgroundColor: colors.background, borderColor: colors.border, color: colors.text, borderRadius: radius.md, paddingHorizontal: spacing.md }]}
        />
        <TextInput
          value={cost}
          onChangeText={setCost}
          keyboardType="numeric"
          placeholder="Points cost"
          placeholderTextColor={colors.textSecondary}
          style={[styles.input, typography.body, { minHeight: primaryTapHeight, backgroundColor: colors.background, borderColor: colors.border, color: colors.text, borderRadius: radius.md, paddingHorizontal: spacing.md }]}
        />
        <Pressable
          onPress={handleSave}
          style={[styles.btn, { minHeight: primaryTapHeight, backgroundColor: colors.primary, borderRadius: radius.md }]}
        >
          <Text style={[typography.button, { color: colors.primaryText }]}>
            {editingId ? 'Update Reward' : 'Add Reward'}
          </Text>
        </Pressable>
      </View>

      <View style={{ gap: spacing.sm }}>
        <Text style={[typography.heading, { color: colors.text }]}>All Rewards</Text>
        {rewards.map((rw) => (
          <Pressable
            key={rw.id}
            onPress={() => {
              setEditingId(rw.id);
              setTitle(rw.title);
              setCost(String(rw.costPoints));
            }}
            style={[styles.row, { backgroundColor: colors.surface, borderColor: colors.border, borderRadius: radius.md, padding: spacing.md }]}
          >
            <View style={{ flex: 1 }}>
              <Text style={[typography.bodyMedium, { color: colors.text }]}>{rw.title}</Text>
              <Text style={[typography.caption, { color: colors.textSecondary }]}>Tap to edit</Text>
            </View>
            <Text style={[typography.label, { color: colors.primary }]}>{rw.costPoints}⭐</Text>
          </Pressable>
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  card: { borderWidth: 1 },
  input: { borderWidth: 1 },
  btn: { alignItems: 'center', justifyContent: 'center' },
  row: { flexDirection: 'row', alignItems: 'center', borderWidth: 1 },
});
