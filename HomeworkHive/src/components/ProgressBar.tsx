import React from 'react';
import { StyleSheet, View } from 'react-native';

import { useAppTheme } from '../theme';

interface ProgressBarProps {
  percent: number;
  color?: string;
  height?: number;
}

export function ProgressBar({ percent, color, height = 10 }: ProgressBarProps) {
  const { colors, radius } = useAppTheme();
  const clamped = Math.max(0, Math.min(100, percent));

  return (
    <View
      accessible
      accessibilityRole="progressbar"
      accessibilityValue={{ min: 0, max: 100, now: clamped }}
      style={[
        styles.track,
        {
          height,
          backgroundColor: colors.surfaceMuted,
          borderRadius: radius.pill,
        },
      ]}
    >
      <View
        style={{
          width: `${clamped}%`,
          height: '100%',
          backgroundColor: color ?? (clamped === 100 ? colors.success : colors.primary),
          borderRadius: radius.pill,
        }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  track: {
    width: '100%',
    overflow: 'hidden',
  },
});
