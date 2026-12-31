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
import { RootStackParamList } from '../types';

type Props = NativeStackScreenProps<RootStackParamList, 'ForgotPassword'>;

export function ForgotPasswordScreen({ navigation }: Props) {
  const { sendPasswordReset, loading } = useAuth();
  const { colors, spacing, radius, typography, primaryTapHeight } = useAppTheme();
  const [email, setEmail] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [sent, setSent] = useState(false);

  const handleSend = async () => {
    setError(null);
    const res = await sendPasswordReset(email);
    if (!res.ok) setError(res.error ?? 'Could not send reset email.');
    else setSent(true);
  };

  return (
    <ScrollView
      style={{ flex: 1, backgroundColor: colors.background }}
      contentContainerStyle={{ padding: spacing.xl, gap: spacing.lg }}
      keyboardShouldPersistTaps="handled"
    >
      <Text style={[typography.title, { color: colors.text }]}>Reset your password</Text>
      <Text style={[typography.body, { color: colors.textSecondary }]}>
        Enter the email linked to your HomeworkHive account and we’ll send a reset link.
      </Text>

      {error ? (
        <View style={[styles.banner, { backgroundColor: colors.dangerSoft, borderRadius: radius.md, padding: spacing.md }]}>
          <Ionicons name="alert-circle" size={18} color={colors.danger} />
          <Text style={[typography.caption, { color: colors.danger, flex: 1 }]}>{error}</Text>
        </View>
      ) : null}

      {sent ? (
        <View style={[styles.banner, { backgroundColor: colors.successSoft, borderRadius: radius.md, padding: spacing.md }]}>
          <Ionicons name="checkmark-circle" size={18} color={colors.success} />
          <Text style={[typography.caption, { color: colors.success, flex: 1 }]}>
            If an account exists for {email.trim()}, a password reset link is on the way.
          </Text>
        </View>
      ) : null}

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

      <Pressable
        onPress={handleSend}
        disabled={loading}
        style={[
          styles.primaryBtn,
          {
            minHeight: primaryTapHeight,
            backgroundColor: colors.primary,
            borderRadius: radius.md,
          },
        ]}
      >
        {loading ? (
          <ActivityIndicator color={colors.primaryText} />
        ) : (
          <Text style={[typography.button, { color: colors.primaryText }]}>Send Reset Link</Text>
        )}
      </Pressable>

      <Pressable onPress={() => navigation.goBack()} style={{ alignItems: 'center', minHeight: 44, justifyContent: 'center' }}>
        <Text style={[typography.bodyMedium, { color: colors.primary }]}>Back to Sign In</Text>
      </Pressable>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  input: { borderWidth: 1 },
  primaryBtn: { alignItems: 'center', justifyContent: 'center' },
  banner: { flexDirection: 'row', alignItems: 'center', gap: 8 },
});
