import React from 'react';
import { View, TouchableOpacity, Text, StyleSheet } from 'react-native';
import { Route, MapPin, ClipboardList, User } from 'lucide-react-native';
import { colors } from '../../theme/colors';

export type TabKey = 'minhaRota' | 'pontoAtual' | 'historico' | 'perfil';

const tabs: { key: TabKey; label: string; Icon: typeof Route }[] = [
  { key: 'minhaRota', label: 'Minha Rota', Icon: Route },
  { key: 'pontoAtual', label: 'Ponto Atual', Icon: MapPin },
  { key: 'historico', label: 'Histórico', Icon: ClipboardList },
  { key: 'perfil', label: 'Perfil', Icon: User },
];

interface BottomNavProps {
  active: TabKey;
  onChange: (key: TabKey) => void;
}

export function BottomNav({ active, onChange }: BottomNavProps) {
  return (
    <View style={styles.container}>
      {tabs.map(({ key, label, Icon }) => {
        const isActive = key === active;
        return (
          <TouchableOpacity key={key} style={styles.tab} onPress={() => onChange(key)}>
            <View style={[styles.iconWrap, isActive && styles.iconWrapActive]}>
              <Icon size={18} color={isActive ? colors.white : colors.textSecondary} />
            </View>
            <Text style={[styles.label, isActive && { color: colors.primaryDark, fontWeight: '700' }]}>
              {label}
            </Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    borderTopWidth: 1,
    borderTopColor: colors.border,
    backgroundColor: colors.white,
    paddingVertical: 8,
  },
  tab: { flex: 1, alignItems: 'center' },
  iconWrap: {
    width: 32, height: 32, borderRadius: 8,
    alignItems: 'center', justifyContent: 'center', marginBottom: 2,
  },
  iconWrapActive: { backgroundColor: colors.primary },
  label: { fontSize: 10, color: colors.textSecondary },
});