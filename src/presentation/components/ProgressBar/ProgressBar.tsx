import React from 'react';
import { View, StyleSheet } from 'react-native';
import { colors } from '../../theme/colors';

interface ProgressBarProps {
  percent: number; // 0 a 100
  color?: string;
  height?: number;
}

export function ProgressBar({ percent, color = colors.primary, height = 8 }: ProgressBarProps) {
  const clamped = Math.max(0, Math.min(100, percent));
  return (
    <View style={[styles.track, { height, borderRadius: height / 2 }]}>
      <View
        style={{ width: `${clamped}%`, height, borderRadius: height / 2, backgroundColor: color }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  track: { backgroundColor: '#E5E7EB', overflow: 'hidden', width: '100%' },
});