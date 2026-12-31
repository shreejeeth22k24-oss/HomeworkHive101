import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

import { useAppTheme } from '../theme';

interface EmptyStateProps {
  icon?: keyof typeof Ionicons.glyphMap;
  title: string;
  message: string;
  actionLabel?: string;
  onAction?: () => void;
}

export function EmptyState({
  icon = 'sparkles-outline',
  title,
  message,
  actionLabel,
  onAction,
}: EmptyStateProps) {
  const { colors, spacing, radius, typography, primaryTapHeight } = useAppTheme();

  return (
    <View style={[styles.container, { padding: spacing.xxl, gap: spacing.sm }]}>
      <View style={[styles.iconWrap, { backgroundColor: colors.primarySoft, borderRadius: radius.pill }]}>
        <Ionicons name={icon} size={30} color={colors.primary} />
      </View>
      <Text style={[typography.heading, { color: colors.text, textAlign: 'center', marginTop: spacing.xs }]}>
        {title}
      </Text>
      <Text style={[typography.body, { color: colors.textSecondary, textAlign: 'center' }]}>
        {message}
      </Text>
      {actionLabel && onAction ? (
        <Pressable
          onPress={onAction}
          style={[
            styles.button,
            {
              minHeight: primaryTapHeight,
              backgroundColor: colors.primary,
              borderRadius: radius.md,
              paddingHorizontal: spacing.xl,
              marginTop: spacing.md,
            },
          ]}
        >
          <Text style={[typography.button, { color: colors.primaryText }]}>{actionLabel}</Text>
        </Pressable>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { alignItems: 'center', justifyContent: 'center' },
  iconWrap: { width: 64, height: 64, alignItems: 'center', justifyContent: 'center' },
  button: { alignItems: 'center', justifyContent: 'center' },
});
