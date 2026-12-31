import React, { useEffect, useRef } from 'react';
import { Animated, StyleSheet, Text } from 'react-native';

import { useAppTheme } from '../theme';

interface CelebrationToastProps {
  message: string | null;
  onDismiss: () => void;
}

export function CelebrationToast({ message, onDismiss }: CelebrationToastProps) {
  const { colors, radius, typography } = useAppTheme();
  const scale = useRef(new Animated.Value(0.6)).current;
  const opacity = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (!message) return;

    Animated.parallel([
      Animated.spring(scale, { toValue: 1, friction: 5, useNativeDriver: true }),
      Animated.timing(opacity, { toValue: 1, duration: 180, useNativeDriver: true }),
    ]).start();

    const timer = setTimeout(() => {
      Animated.timing(opacity, { toValue: 0, duration: 220, useNativeDriver: true }).start(() => {
        onDismiss();
      });
    }, 2000);

    return () => clearTimeout(timer);
  }, [message, onDismiss, opacity, scale]);

  if (!message) return null;

  return (
    <Animated.View
      pointerEvents="none"
      style={[
        styles.toast,
        {
          opacity,
          transform: [{ scale }],
          backgroundColor: colors.success,
          borderRadius: radius.pill,
        },
      ]}
    >
      <Text style={[typography.bodyMedium, { color: '#FFFFFF', textAlign: 'center' }]}>
        {message}
      </Text>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  toast: {
    position: 'absolute',
    bottom: 24,
    left: 24,
    right: 24,
    paddingVertical: 14,
    paddingHorizontal: 20,
    elevation: 6,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
  },
});
