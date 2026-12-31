import React, { useState } from 'react';
import { Alert, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';

import { useAuth, useData } from '../context';
import { useAppTheme } from '../theme';
import { AssignmentPriority, RootStackParamList } from '../types';
import { addDaysISO, getTodayISO } from '../utils/homeworkLogic';

type Props = NativeStackScreenProps<RootStackParamList, 'AssignmentForm'>;

export function AssignmentFormScreen({ route, navigation }: Props) {
  const existingId = route.params?.assignmentId;
  const { user } = useAuth();
  const { assignments, subjects, saveAssignment } = useData();
  const { colors, spacing, radius, typography, primaryTapHeight } = useAppTheme();

  const existing = assignments.find((a) => a.id === existingId);

  const [title, setTitle] = useState(existing?.title ?? '');
  const [subjectId, setSubjectId] = useState(existing?.subjectId ?? existing?.subject.id ?? subjects[0]?.id ?? 'subj-math');
  const [dueDate, setDueDate] = useState(existing?.dueDate ?? addDaysISO(getTodayISO(), 1));
  const [priority, setPriority] = useState<AssignmentPriority>(existing?.priority ?? 'medium');
  const [points, setPoints] = useState(String(existing?.points ?? 20));
  const [notes, setNotes] = useState(existing?.notes ?? '');

  const handleSave = () => {
    if (!title.trim()) {
      Alert.alert('Missing title', 'Please enter a homework title.');
      return;
    }
    if (!/^\d{4}-\d{2}-\d{2}$/.test(dueDate.trim())) {
      Alert.alert('Invalid date', 'Use format YYYY-MM-DD (e.g. 2027-01-02).');
      return;
    }
    saveAssignment(
      {
        title: title.trim(),
        subjectId,
        dueDate: dueDate.trim(),
        priority,
        notes,
        points: Number(points) || 10,
      },
      existingId,
      user?.role === 'teacher' ? user.id : undefined
    );
    navigation.goBack();
  };

  const quickDates = [
    { label: 'Today', value: getTodayISO() },
    { label: 'Tomorrow', value: addDaysISO(getTodayISO(), 1) },
    { label: '+3 days', value: addDaysISO(getTodayISO(), 3) },
    { label: '+1 week', value: addDaysISO(getTodayISO(), 7) },
  ];

  return (
    <ScrollView
      style={{ flex: 1, backgroundColor: colors.background }}
      contentContainerStyle={{ padding: spacing.lg, gap: spacing.lg }}
      keyboardShouldPersistTaps="handled"
    >
      <View style={{ gap: spacing.xs }}>
        <Text style={[typography.label, { color: colors.textSecondary }]}>TITLE</Text>
        <TextInput
          value={title}
          onChangeText={setTitle}
          placeholder="e.g., Chapter 6 Practice Sheet"
          placeholderTextColor={colors.textSecondary}
          style={[styles.input, typography.body, { minHeight: primaryTapHeight, backgroundColor: colors.surface, borderColor: colors.border, color: colors.text, borderRadius: radius.md, paddingHorizontal: spacing.md }]}
        />
      </View>

      <View style={{ gap: spacing.xs }}>
        <Text style={[typography.label, { color: colors.textSecondary }]}>SUBJECT</Text>
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
          {subjects.map((s) => {
            const active = subjectId === s.id;
            return (
              <Pressable
                key={s.id}
                onPress={() => setSubjectId(s.id)}
                style={[styles.chip, { minHeight: 44, backgroundColor: active ? s.color + '22' : colors.surface, borderColor: active ? s.color : colors.border, borderRadius: radius.pill }]}
              >
                <Text style={[typography.label, { color: active ? s.color : colors.textSecondary }]}>{s.name}</Text>
              </Pressable>
            );
          })}
        </View>
      </View>

      <View style={{ gap: spacing.xs }}>
        <Text style={[typography.label, { color: colors.textSecondary }]}>DUE DATE (YYYY-MM-DD)</Text>
        <TextInput
          value={dueDate}
          onChangeText={setDueDate}
          placeholder="YYYY-MM-DD"
          placeholderTextColor={colors.textSecondary}
          style={[styles.input, typography.body, { minHeight: primaryTapHeight, backgroundColor: colors.surface, borderColor: colors.border, color: colors.text, borderRadius: radius.md, paddingHorizontal: spacing.md }]}
        />
        <View style={{ flexDirection: 'row', gap: 6, flexWrap: 'wrap', marginTop: 4 }}>
          {quickDates.map((d) => (
            <Pressable
              key={d.label}
              onPress={() => setDueDate(d.value)}
              style={[styles.chip, { minHeight: 36, backgroundColor: dueDate === d.value ? colors.primarySoft : colors.surface, borderColor: dueDate === d.value ? colors.primary : colors.border, borderRadius: radius.sm }]}
            >
              <Text style={[typography.caption, { color: dueDate === d.value ? colors.primary : colors.textSecondary }]}>{d.label}</Text>
            </Pressable>
          ))}
        </View>
      </View>

      <View style={{ flexDirection: 'row', gap: spacing.md }}>
        <View style={{ flex: 1, gap: spacing.xs }}>
          <Text style={[typography.label, { color: colors.textSecondary }]}>PRIORITY</Text>
          <View style={{ flexDirection: 'row', gap: 6 }}>
            {(['high', 'medium', 'low'] as AssignmentPriority[]).map((p) => {
              const active = priority === p;
              return (
                <Pressable
                  key={p}
                  onPress={() => setPriority(p)}
                  style={[styles.chip, { flex: 1, minHeight: 44, alignItems: 'center', backgroundColor: active ? colors.primarySoft : colors.surface, borderColor: active ? colors.primary : colors.border, borderRadius: radius.md }]}
                >
                  <Text style={[typography.caption, { color: active ? colors.primary : colors.textSecondary, fontWeight: '600', textTransform: 'capitalize' }]}>{p}</Text>
                </Pressable>
              );
            })}
          </View>
        </View>

        <View style={{ width: 96, gap: spacing.xs }}>
          <Text style={[typography.label, { color: colors.textSecondary }]}>STARS</Text>
          <TextInput
            value={points}
            onChangeText={setPoints}
            keyboardType="numeric"
            style={[styles.input, typography.body, { minHeight: 44, backgroundColor: colors.surface, borderColor: colors.border, color: colors.text, borderRadius: radius.md, paddingHorizontal: spacing.md, textAlign: 'center' }]}
          />
        </View>
      </View>

      <View style={{ gap: spacing.xs }}>
        <Text style={[typography.label, { color: colors.textSecondary }]}>DESCRIPTION / NOTES</Text>
        <TextInput
          value={notes}
          onChangeText={setNotes}
          multiline
          placeholder="Optional details or instructions..."
          placeholderTextColor={colors.textSecondary}
          style={[styles.input, typography.body, { minHeight: 100, backgroundColor: colors.surface, borderColor: colors.border, color: colors.text, borderRadius: radius.md, padding: spacing.md, textAlignVertical: 'top' }]}
        />
      </View>

      <Pressable
        onPress={handleSave}
        style={[styles.saveBtn, { minHeight: primaryTapHeight, backgroundColor: colors.primary, borderRadius: radius.md }]}
      >
        <Text style={[typography.button, { color: colors.primaryText }]}>
          {existing ? 'Save Changes' : 'Create Assignment'}
        </Text>
      </Pressable>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  input: { borderWidth: 1 },
  chip: { paddingHorizontal: 12, justifyContent: 'center', borderWidth: 1 },
  saveBtn: { alignItems: 'center', justifyContent: 'center' },
});
