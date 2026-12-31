import React, { useState } from 'react';
import {
  ActivityIndicator,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { Ionicons } from '@expo/vector-icons';

import { useAuth } from '../context';
import { useAppTheme } from '../theme';
import { RootStackParamList, UserRole } from '../types';

type Props = NativeStackScreenProps<RootStackParamList, 'SignUp'>;

const ROLES: { key: UserRole; label: string; icon: keyof typeof Ionicons.glyphMap }[] = [
  { key: 'student', label: 'Student', icon: 'school-outline' },
  { key: 'parent', label: 'Parent', icon: 'people-outline' },
  { key: 'teacher', label: 'Teacher', icon: 'easel-outline' },
];

export function SignUpScreen({ navigation }: Props) {
  const { signUpWithEmail, loading } = useAuth();
  const { colors, spacing, radius, typography, primaryTapHeight } = useAppTheme();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState<UserRole>('student');
  const [error, setError] = useState<string | null>(null);

  const handleCreate = async () => {
    setError(null);
    const res = await signUpWithEmail(name, email, password, role);
    if (!res.ok) setError(res.error ?? 'Could not create account.');
  };

  return (
    <ScrollView
      style={{ flex: 1, backgroundColor: colors.background }}
      contentContainerStyle={{ padding: spacing.xl, gap: spacing.lg }}
      keyboardShouldPersistTaps="handled"
    >
      <View>
        <Text style={[typography.title, { color: colors.text }]}>Create your account</Text>
        <Text style={[typography.body, { color: colors.textSecondary, marginTop: spacing.xs }]}>
          Pick your role so we tailor HomeworkHive for you.
        </Text>
      </View>

      {error ? (
        <View style={[styles.errorBox, { backgroundColor: colors.dangerSoft, borderRadius: radius.md, padding: spacing.md }]}>
          <Ionicons name="alert-circle" size={18} color={colors.danger} />
          <Text style={[typography.caption, { color: colors.danger, flex: 1 }]}>{error}</Text>
        </View>
      ) : null}

      <View style={{ gap: spacing.xs }}>
        <Text style={[typography.label, { color: colors.textSecondary }]}>I AM A...</Text>
        <View style={{ flexDirection: 'row', gap: spacing.sm }}>
          {ROLES.map((item) => {
            const active = role === item.key;
            return (
              <Pressable
                key={item.key}
                onPress={() => setRole(item.key)}
                style={[
                  styles.roleCard,
                  {
                    minHeight: 64,
                    backgroundColor: active ? colors.primarySoft : colors.surface,
                    borderColor: active ? colors.primary : colors.border,
                    borderRadius: radius.md,
                  },
                ]}
              >
                <Ionicons name={item.icon} size={22} color={active ? colors.primary : colors.textSecondary} />
                <Text style={[typography.label, { color: active ? colors.primary : colors.text }]}>
                  {item.label}
                </Text>
              </Pressable>
            );
          })}
        </View>
      </View>

      <View style={{ gap: spacing.xs }}>
        <Text style={[typography.label, { color: colors.textSecondary }]}>FULL NAME</Text>
        <TextInput
          value={name}
          onChangeText={setName}
          placeholder="Your name"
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
        <Text style={[typography.label, { color: colors.textSecondary }]}>EMAIL</Text>
        <TextInput
          value={email}
          onChangeText={setEmail}
          autoCapitalize="none"
          keyboardType="email-address"
          placeholder="you@school.edu"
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
        <Text style={[typography.label, { color: colors.textSecondary }]}>PASSWORD</Text>
        <TextInput
          value={password}
          onChangeText={setPassword}
          secureTextEntry
          placeholder="Minimum 6 characters"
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

      <Pressable
        onPress={handleCreate}
        disabled={loading}
        style={[
          styles.primaryBtn,
          {
            minHeight: primaryTapHeight,
            backgroundColor: colors.primary,
            borderRadius: radius.md,
            opacity: loading ? 0.7 : 1,
          },
        ]}
      >
        {loading ? (
          <ActivityIndicator color={colors.primaryText} />
        ) : (
          <Text style={[typography.button, { color: colors.primaryText }]}>Create Account</Text>
        )}
      </Pressable>

      <Pressable
        onPress={() => navigation.goBack()}
        style={{ alignItems: 'center', minHeight: 44, justifyContent: 'center' }}
      >
        <Text style={[typography.body, { color: colors.textSecondary }]}>
          Already have an account? <Text style={{ color: colors.primary, fontWeight: '700' }}>Sign In</Text>
        </Text>
      </Pressable>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  input: { borderWidth: 1 },
  primaryBtn: { alignItems: 'center', justifyContent: 'center' },
  errorBox: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  roleCard: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: 6, borderWidth: 1 },
});
