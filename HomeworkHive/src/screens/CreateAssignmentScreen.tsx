import React, { useState } from 'react';
import { Alert, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';

import { accessibleButtonProps, useAppTheme } from '../theme';
import { RootStackParamList } from '../types';

type Props = NativeStackScreenProps<RootStackParamList, 'CreateAssignment'>;

export function CreateAssignmentScreen({ navigation }: Props) {
  const { colors, spacing, radius, typography, primaryTapHeight } = useAppTheme();
  const [title, setTitle] = useState('');
  const [subject, setSubject] = useState('Mathematics');
  const [notes, setNotes] = useState('');

  const handleSave = () => {
    if (!title.trim()) {
      Alert.alert('Missing title', 'Please enter an assignment title.');
      return;
    }
    Alert.alert('Assignment ready', `"${title.trim()}" prepared for ${subject} (demo mode).`, [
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
          style={[
            styles.input,
            typography.body,
            {
              minHeight: primaryTapHeight,
              backgroundColor: colors.surface,
              borderColor: colors.border,
              color: colors.text,
              borderRadius: radius.md,
              paddingHorizontal: spacing.md,
            },
          ]}
        />
      </View>

      <View style={{ gap: spacing.xs }}>
        <Text style={[typography.label, { color: colors.textSecondary }]}>SUBJECT</Text>
        <TextInput
          value={subject}
          onChangeText={setSubject}
          placeholder="Subject name"
          placeholderTextColor={colors.textSecondary}
          style={[
            styles.input,
            typography.body,
            {
              minHeight: primaryTapHeight,
              backgroundColor: colors.surface,
              borderColor: colors.border,
              color: colors.text,
              borderRadius: radius.md,
              paddingHorizontal: spacing.md,
            },
          ]}
        />
      </View>

      <View style={{ gap: spacing.xs }}>
        <Text style={[typography.label, { color: colors.textSecondary }]}>INSTRUCTIONS</Text>
        <TextInput
          value={notes}
          onChangeText={setNotes}
          multiline
          placeholder="Add helpful instructions for students and parents..."
          placeholderTextColor={colors.textSecondary}
          style={[
            styles.input,
            typography.body,
            {
              minHeight: 110,
              backgroundColor: colors.surface,
              borderColor: colors.border,
              color: colors.text,
              borderRadius: radius.md,
              padding: spacing.md,
              textAlignVertical: 'top',
            },
          ]}
        />
      </View>

      <Pressable
        onPress={handleSave}
        {...accessibleButtonProps('Save assignment')}
        style={[
          styles.button,
          {
            minHeight: primaryTapHeight,
            backgroundColor: colors.primary,
            borderRadius: radius.md,
          },
        ]}
      >
        <Text style={[typography.button, { color: colors.primaryText }]}>Publish Assignment</Text>
      </Pressable>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  input: { borderWidth: 1 },
  button: { alignItems: 'center', justifyContent: 'center' },
});
