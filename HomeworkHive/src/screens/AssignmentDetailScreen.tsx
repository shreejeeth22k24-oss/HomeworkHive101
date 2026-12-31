import React, { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { Ionicons } from '@expo/vector-icons';

import { ProgressBar } from '../components';
import { useAuth, useData } from '../context';
import { useAppTheme } from '../theme';
import { RootStackParamList } from '../types';
import { calculateSubtaskProgress, SUBTASK_POINTS } from '../utils/homeworkLogic';

type Props = NativeStackScreenProps<RootStackParamList, 'AssignmentDetail'>;

export function AssignmentDetailScreen({ route, navigation }: Props) {
  const { assignmentId } = route.params;
  const { user } = useAuth();
  const {
    assignments,
    getSubtasksForAssignment,
    toggleAssignmentComplete,
    addSubtask,
    toggleSubtask,
    moveSubtask,
    deleteSubtask,
  } = useData();
  const { colors, spacing, radius, typography, primaryTapHeight } = useAppTheme();

  const [newStep, setNewStep] = useState('');
  const assignment = assignments.find((a) => a.id === assignmentId);
  const subtasks = getSubtasksForAssignment(assignmentId);
  const progress = calculateSubtaskProgress(subtasks);

  if (!assignment) {
    return (
      <View style={[styles.centered, { backgroundColor: colors.background, padding: spacing.xl }]}>
        <Text style={[typography.heading, { color: colors.text }]}>Assignment not found</Text>
      </View>
    );
  }

  const completed = assignment.status === 'completed';
  const canEdit = user?.role === 'student' || user?.role === 'teacher';
  const isAdult = user?.role === 'parent' || user?.role === 'teacher';

  const handleAddStep = () => {
    if (!newStep.trim()) return;
    addSubtask(assignment.id, newStep);
    setNewStep('');
  };

  return (
    <ScrollView
      style={{ flex: 1, backgroundColor: colors.background }}
      contentContainerStyle={{ padding: spacing.lg, gap: spacing.lg }}
      keyboardShouldPersistTaps="handled"
    >
      <View style={[styles.card, { backgroundColor: colors.surface, borderColor: colors.border, borderRadius: radius.lg, padding: spacing.xl, gap: spacing.md }]}>
        <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
          <View style={[styles.subjectChip, { backgroundColor: assignment.subject.color + '1A', borderRadius: radius.pill }]}>
            <View style={[styles.dot, { backgroundColor: assignment.subject.color }]} />
            <Text style={[typography.label, { color: assignment.subject.color }]}>{assignment.subject.name}</Text>
          </View>
          {canEdit ? (
            <Pressable
              onPress={() => navigation.navigate('AssignmentForm', { assignmentId: assignment.id })}
              style={{ flexDirection: 'row', alignItems: 'center', gap: 4, minHeight: 40, paddingHorizontal: 8 }}
            >
              <Ionicons name="create-outline" size={18} color={colors.primary} />
              <Text style={[typography.caption, { color: colors.primary, fontWeight: '700' }]}>Edit</Text>
            </Pressable>
          ) : null}
        </View>

        <Text style={[typography.title, { color: colors.text }]}>{assignment.title}</Text>

        <View style={styles.metaRow}>
          <Ionicons name="time-outline" size={18} color={colors.textSecondary} />
          <Text style={[typography.body, { color: colors.textSecondary }]}>Due: {assignment.dueLabel}</Text>
        </View>
        <View style={styles.metaRow}>
          <Ionicons name="star-outline" size={18} color={colors.warning} />
          <Text style={[typography.body, { color: colors.textSecondary }]}>
            Worth {assignment.points ?? 10} stars · {assignment.priority.toUpperCase()} priority
          </Text>
        </View>

        {assignment.notes ? (
          <View style={{ backgroundColor: colors.surfaceMuted, borderRadius: radius.md, padding: spacing.md }}>
            <Text style={[typography.label, { color: colors.textSecondary }]}>NOTES</Text>
            <Text style={[typography.body, { color: colors.text, marginTop: spacing.xs }]}>{assignment.notes}</Text>
          </View>
        ) : null}
      </View>

      {/* Project Breakdown (Subtasks) */}
      <View style={[styles.card, { backgroundColor: colors.surface, borderColor: colors.border, borderRadius: radius.lg, padding: spacing.lg, gap: spacing.md }]}>
        <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
          <Text style={[typography.heading, { color: colors.text }]}>Steps Checklist</Text>
          <Text style={[typography.label, { color: colors.primary }]}>{progress}% done</Text>
        </View>

        <ProgressBar percent={progress} height={12} />

        {subtasks.length === 0 ? (
          <Text style={[typography.caption, { color: colors.textSecondary }]}>
            Break this assignment into bite-sized steps (+{SUBTASK_POINTS}⭐ per step).
          </Text>
        ) : (
          subtasks.map((step, index) => (
            <View key={step.id} style={[styles.stepRow, { borderColor: colors.border, borderRadius: radius.md, padding: spacing.sm }]}>
              <Pressable onPress={() => toggleSubtask(step.id)} hitSlop={8}>
                <Ionicons
                  name={step.isCompleted ? 'checkmark-circle' : 'ellipse-outline'}
                  size={24}
                  color={step.isCompleted ? colors.success : colors.textSecondary}
                />
              </Pressable>
              <Text
                style={[
                  typography.body,
                  {
                    flex: 1,
                    color: step.isCompleted ? colors.textSecondary : colors.text,
                    textDecorationLine: step.isCompleted ? 'line-through' : 'none',
                  },
                ]}
              >
                {step.title}
              </Text>
              {canEdit ? (
                <View style={{ flexDirection: 'row', alignItems: 'center', gap: 2 }}>
                  <Pressable onPress={() => moveSubtask(step.id, 'up')} disabled={index === 0} style={styles.stepIconBtn}>
                    <Ionicons name="arrow-up" size={16} color={index === 0 ? colors.border : colors.textSecondary} />
                  </Pressable>
                  <Pressable onPress={() => moveSubtask(step.id, 'down')} disabled={index === subtasks.length - 1} style={styles.stepIconBtn}>
                    <Ionicons name="arrow-down" size={16} color={index === subtasks.length - 1 ? colors.border : colors.textSecondary} />
                  </Pressable>
                  <Pressable onPress={() => deleteSubtask(step.id)} style={styles.stepIconBtn}>
                    <Ionicons name="trash-outline" size={16} color={colors.danger} />
                  </Pressable>
                </View>
              ) : null}
            </View>
          ))
        )}

        {canEdit ? (
          <View style={{ flexDirection: 'row', gap: 8 }}>
            <TextInput
              value={newStep}
              onChangeText={setNewStep}
              onSubmitEditing={handleAddStep}
              placeholder="Add a small step..."
              placeholderTextColor={colors.textSecondary}
              style={[styles.stepInput, typography.body, { flex: 1, minHeight: 48, backgroundColor: colors.background, borderColor: colors.border, color: colors.text, borderRadius: radius.md, paddingHorizontal: spacing.md }]}
            />
            <Pressable
              onPress={handleAddStep}
              style={[styles.addStepBtn, { minWidth: 52, minHeight: 48, backgroundColor: colors.primary, borderRadius: radius.md }]}
            >
              <Ionicons name="add" size={24} color={colors.primaryText} />
            </Pressable>
          </View>
        ) : null}
      </View>

      {user?.role === 'student' ? (
        <Pressable
          onPress={() => toggleAssignmentComplete(assignment.id)}
          style={[styles.primaryBtn, { minHeight: primaryTapHeight, backgroundColor: completed ? colors.success : colors.primary, borderRadius: radius.md }]}
        >
          <Ionicons name={completed ? 'checkmark-circle' : 'sparkles-outline'} size={22} color={colors.primaryText} />
          <Text style={[typography.button, { color: colors.primaryText }]}>
            {completed ? 'Completed!' : `Mark Done (+${assignment.points ?? 10}⭐)`}
          </Text>
        </Pressable>
      ) : null}

      {isAdult ? (
        <View style={{ flexDirection: 'row', gap: spacing.sm }}>
          <Pressable
            onPress={() => navigation.navigate('SubmissionReview', { assignmentId: assignment.id })}
            style={[styles.primaryBtn, { flex: 1, minHeight: primaryTapHeight, backgroundColor: colors.primary, borderRadius: radius.md }]}
          >
            <Text style={[typography.button, { color: colors.primaryText }]}>Submissions</Text>
          </Pressable>
          <Pressable
            onPress={() => navigation.navigate('Messages', { assignmentId: assignment.id })}
            style={[styles.primaryBtn, { flex: 1, minHeight: primaryTapHeight, backgroundColor: colors.surface, borderColor: colors.border, borderWidth: 1, borderRadius: radius.md }]}
          >
            <Ionicons name="chatbubble-outline" size={18} color={colors.primary} />
            <Text style={[typography.button, { color: colors.primary }]}>Message</Text>
          </Pressable>
        </View>
      ) : null}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  centered: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  card: { borderWidth: 1 },
  subjectChip: { flexDirection: 'row', alignItems: 'center', gap: 6, paddingHorizontal: 12, paddingVertical: 6 },
  dot: { width: 8, height: 8, borderRadius: 4 },
  metaRow: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  stepRow: { flexDirection: 'row', alignItems: 'center', gap: 10, borderWidth: 1 },
  stepIconBtn: { width: 32, height: 32, alignItems: 'center', justifyContent: 'center' },
  stepInput: { borderWidth: 1 },
  addStepBtn: { alignItems: 'center', justifyContent: 'center' },
  primaryBtn: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8 },
});
