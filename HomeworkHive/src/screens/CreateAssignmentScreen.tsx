import React, { useState } from 'react';
import { Alert, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';

import { useAuth, useData } from '../context';
import { accessibleButtonProps, useAppTheme } from '../theme';
import { AssignmentPriority, RootStackParamList } from '../types';
import { addDaysISO, getTodayISO } from '../utils/homeworkLogic';

type Props = NativeStackScreenProps<RootStackParamList, 'CreateAssignment'>;

export function CreateAssignmentScreen({ navigation }: Props) {
  const { user } = useAuth();
  const { subjects, profiles, saveAssignment } = useData();
  const { colors, spacing, radius, typography, primaryTapHeight } = useAppTheme();

  const [title, setTitle] = useState('');
  const [subjectId, setSubjectId] = useState(subjects[0]?.id ?? 'subj-math');
  const [dueDate, setDueDate] = useState(addDaysISO(getTodayISO(), 2));
  const [priority, setPriority] = useState<AssignmentPriority>('medium');
  const [points, setPoints] = useState('25');
  const [notes, setNotes] = useState('');

  const studentCount = profiles.filter((p) => p.role === 'student').length;

  const handlePublish = () => {
    if (!title.trim()) {
      Alert.alert('Missing title', 'Please enter an assignment title.');
      return;
    }
    if (!/^\d{4}-\d{2}-\d{2}$/.test(dueDate.trim())) {
      Alert.alert('Invalid date', 'Use format YYYY-MM-DD.');
      return;
    }
    saveAssignment(
      {
        title: title.trim(),
        subjectId,
        dueDate: dueDate.trim(),
        priority,
        notes,
        points: Number(points) || 20,
      },
      undefined,
      user?.id
    );
    Alert.alert('Published', `Synced to ${studentCount} enrolled student${studentCount === 1 ? '' : 's'}.`, [
      { text: 'OK', onPress: () => navigation.goBack() },
    ]);
  };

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
          placeholder="e.g., Chapter 6 Practice Problems"
          placeholderTextColor={colors.textSecondary}
          style={[styles.input, typography.body, { minHeight: primaryTapHeight, backgroundColor: colors.surface, borderColor: colors.border, color: colors.text, borderRadius: radius.md, paddingHorizontal: spacing.md }]}
        />
      </View>

      <View style={{ gap: spacing.xs }}>
        <Text style={[typography.label, { color: colors.textSecondary }]}>SUBJECT / CLASS</Text>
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

      <View style={{ flexDirection: 'row', gap: spacing.md }}>
        <View style={{ flex: 1, gap: spacing.xs }}>
          <Text style={[typography.label, { color: colors.textSecondary }]}>DUE DATE</Text>
          <TextInput
            value={dueDate}
            onChangeText={setDueDate}
            placeholder="YYYY-MM-DD"
            placeholderTextColor={colors.textSecondary}
            style={[styles.input, typography.body, { minHeight: primaryTapHeight, backgroundColor: colors.surface, borderColor: colors.border, color: colors.text, borderRadius: radius.md, paddingHorizontal: spacing.md }]}
          />
        </View>
        <View style={{ width: 96, gap: spacing.xs }}>
          <Text style={[typography.label, { color: colors.textSecondary }]}>STARS</Text>
          <TextInput
            value={points}
            onChangeText={setPoints}
            keyboardType="numeric"
            style={[styles.input, typography.body, { minHeight: primaryTapHeight, backgroundColor: colors.surface, borderColor: colors.border, color: colors.text, borderRadius: radius.md, textAlign: 'center' }]}
          />
        </View>
      </View>

      <View style={{ gap: spacing.xs }}>
        <Text style={[typography.label, { color: colors.textSecondary }]}>PRIORITY</Text>
        <View style={{ flexDirection: 'row', gap: 8 }}>
          {(['high', 'medium', 'low'] as AssignmentPriority[]).map((p) => {
            const active = priority === p;
            return (
              <Pressable
                key={p}
                onPress={() => setPriority(p)}
                style={[styles.chip, { flex: 1, minHeight: 44, alignItems: 'center', backgroundColor: active ? colors.primarySoft : colors.surface, borderColor: active ? colors.primary : colors.border, borderRadius: radius.md }]}
              >
                <Text style={[typography.label, { color: active ? colors.primary : colors.textSecondary, textTransform: 'capitalize' }]}>{p}</Text>
              </Pressable>
            );
          })}
        </View>
      </View>

      <View style={{ gap: spacing.xs }}>
        <Text style={[typography.label, { color: colors.textSecondary }]}>INSTRUCTIONS</Text>
        <TextInput
          value={notes}
          onChangeText={setNotes}
          multiline
          placeholder="Add helpful instructions for students and parents..."
          placeholderTextColor={colors.textSecondary}
          style={[styles.input, typography.body, { minHeight: 110, backgroundColor: colors.surface, borderColor: colors.border, color: colors.text, borderRadius: radius.md, padding: spacing.md, textAlignVertical: 'top' }]}
        />
      </View>

      <Pressable
        onPress={handlePublish}
        {...accessibleButtonProps('Publish class assignment')}
        style={[styles.button, { minHeight: primaryTapHeight, backgroundColor: colors.primary, borderRadius: radius.md }]}
      >
        <Text style={[typography.button, { color: colors.primaryText }]}>
          Publish to Class ({studentCount} enrolled)
        </Text>
      </Pressable>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  input: { borderWidth: 1 },
  chip: { paddingHorizontal: 14, justifyContent: 'center', borderWidth: 1 },
  button: { alignItems: 'center', justifyContent: 'center' },
});
