import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Truck, RefreshCw } from 'lucide-react-native';
import { StatusBadge } from '../StatusBadge/StatusBadge';
import { colors } from '../../theme/colors';

interface AppHeaderProps {
  badgeLabel?: string; // "OPERACIONAL", "ONLINE", "GPS ATIVO"
  subtitle?: string; // "Equipe Sul 04 · Caminhão 182"
  onSyncPress?: () => void;
}

export function AppHeader({ badgeLabel, subtitle, onSyncPress }: AppHeaderProps) {
  return (
    <View style={styles.container}>
      <View style={styles.left}>
        <Truck size={22} color={colors.primaryDark} />
        <View>
          <View style={styles.titleRow}>
            <Text style={styles.title}>EcoRota</Text>
            {badgeLabel && <StatusBadge label={badgeLabel} variant="success" dot />}
          </View>
          {subtitle && <Text style={styles.subtitle}>{subtitle}</Text>}
        </View>
      </View>
      <TouchableOpacity onPress={onSyncPress} style={styles.syncButton}>
        <RefreshCw size={18} color={colors.primaryDark} />
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 10,
    backgroundColor: colors.white,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  left: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  titleRow: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  title: { fontSize: 18, fontWeight: '800', color: colors.primaryDark },
  subtitle: { fontSize: 11, color: colors.textSecondary },
  syncButton: {
    width: 36, height: 36, borderRadius: 10,
    alignItems: 'center', justifyContent: 'center',
    backgroundColor: colors.primaryLight,
  },
});