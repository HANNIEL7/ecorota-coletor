import React, { ReactNode } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { colors } from '../../theme/colors';

interface StatCardProps {
  icon: ReactNode;
  label: string;
  value: string;
  unit?: string;
}

export function StatCard({ icon, label, value, unit }: StatCardProps) {
  return (
    <View style={styles.card}>
      <View style={styles.iconBox}>{icon}</View>
      <View>
        <Text style={styles.label}>{label}</Text>
        <Text style={styles.value}>
          {value}
          {unit ? <Text style={styles.unit}> {unit}</Text> : null}
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: colors.infoLight,
    borderRadius: 10,
    padding: 10,
  },
  iconBox: { width: 28, alignItems: 'center' },
  label: { fontSize: 10, fontWeight: '700', color: colors.textSecondary, textTransform: 'uppercase' },
  value: { fontSize: 18, fontWeight: '700', color: colors.textPrimary },
  unit: { fontSize: 12, fontWeight: '400' },
});