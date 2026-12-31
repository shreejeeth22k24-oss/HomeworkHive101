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
import { isSupabaseConfigured } from '../services';
import { useAppTheme } from '../theme';
import { RootStackParamList, UserRole } from '../types';

type Props = NativeStackScreenProps<RootStackParamList, 'SignIn'>;

export function SignInScreen({ navigation }: Props) {
  const { signInWithEmail, signInAsRole, loading } = useAuth();
  const { colors, spacing, radius, typography, primaryTapHeight } = useAppTheme();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async () => {
    setError(null);
    const res = await signInWithEmail(email, password);
    if (!res.ok) setError(res.error ?? 'Could not sign in.');
  };

  return (
    <ScrollView
      style={{ flex: 1, backgroundColor: colors.background }}
      contentContainerStyle={{ padding: spacing.xl, gap: spacing.lg, flexGrow: 1, justifyContent: 'center' }}
      keyboardShouldPersistTaps="handled"
    >
      <View>
        <Text style={[typography.label, { color: colors.primary }]}>HOMEWORKHIVE</Text>
        <Text style={[typography.display, { color: colors.text, marginTop: spacing.xs }]}>
          Welcome back
        </Text>
        <Text style={[typography.body, { color: colors.textSecondary, marginTop: spacing.xs }]}>
          {isSupabaseConfigured
            ? 'Sign in with your Supabase account.'
            : 'Running in offline demo mode — sign in or pick a demo role below.'}
        </Text>
      </View>

      {error ? (
        <View style={[styles.errorBox, { backgroundColor: colors.dangerSoft, borderRadius: radius.md, padding: spacing.md }]}>
          <Ionicons name="alert-circle" size={18} color={colors.danger} />
          <Text style={[typography.caption, { color: colors.danger, flex: 1 }]}>{error}</Text>
        </View>
      ) : null}

      <View style={{ gap: spacing.md }}>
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
            placeholder="At least 6 characters"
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
          onPress={() => navigation.navigate('ForgotPassword')}
          style={{ alignSelf: 'flex-end', minHeight: 36, justifyContent: 'center' }}
        >
          <Text style={[typography.caption, { color: colors.primary, fontWeight: '600' }]}>
            Forgot password?
          </Text>
        </Pressable>

        <Pressable
          onPress={handleSubmit}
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
            <Text style={[typography.button, { color: colors.primaryText }]}>Sign In</Text>
          )}
        </Pressable>
      </View>

      <View style={styles.dividerRow}>
        <View style={[styles.divider, { backgroundColor: colors.border }]} />
        <Text style={[typography.caption, { color: colors.textSecondary }]}>OR TRY DEMO ROLE</Text>
        <View style={[styles.divider, { backgroundColor: colors.border }]} />
      </View>

      <View style={{ flexDirection: 'row', gap: spacing.sm }}>
        {(['student', 'parent', 'teacher'] as UserRole[]).map((role) => (
          <Pressable
            key={role}
            onPress={() => signInAsRole(role)}
            style={[
              styles.roleBtn,
              {
                minHeight: 48,
                backgroundColor: colors.surface,
                borderColor: colors.border,
                borderRadius: radius.md,
              },
            ]}
          >
            <Text style={[typography.label, { color: colors.text, textTransform: 'capitalize' }]}>
              {role}
            </Text>
          </Pressable>
        ))}
      </View>

      <Pressable
        onPress={() => navigation.navigate('SignUp')}
        style={{ alignItems: 'center', minHeight: 44, justifyContent: 'center' }}
      >
        <Text style={[typography.body, { color: colors.textSecondary }]}>
          New here? <Text style={{ color: colors.primary, fontWeight: '700' }}>Create account</Text>
        </Text>
      </Pressable>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  input: { borderWidth: 1 },
  primaryBtn: { alignItems: 'center', justifyContent: 'center' },
  errorBox: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  dividerRow: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  divider: { flex: 1, height: 1 },
  roleBtn: { flex: 1, alignItems: 'center', justifyContent: 'center', borderWidth: 1 },
});
