import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { WifiOff } from 'lucide-react-native';
import { colors } from '../../theme/colors';

export function OfflineBanner({ visible }: { visible: boolean }) {
  if (!visible) return null;
  return (
    <View style={styles.banner}>
      <WifiOff size={14} color={colors.warning} />
      <Text style={styles.text} numberOfLines={1}>
        Sem conexão • Modo offline ativo...
      </Text>
      <Text style={styles.tag}>SALVO LOCAL</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  banner: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: colors.warningLight,
    paddingHorizontal: 16,
    paddingVertical: 6,
  },
  text: { flex: 1, fontSize: 11, color: colors.warning, fontWeight: '600' },
  tag: { fontSize: 10, fontWeight: '800', color: colors.warning },
});