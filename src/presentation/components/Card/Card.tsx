import React, { PropsWithChildren } from 'react';
import { View, StyleSheet, ViewStyle } from 'react-native';
import { colors } from '../../theme/colors';

interface CardProps {
  style?: ViewStyle;
  highlighted?: boolean; // borda colorida, ex: card de "Caçamba Contaminada" selecionado
  highlightColor?: string;
}

export function Card({ children, style, highlighted, highlightColor = colors.danger }: PropsWithChildren<CardProps>) {
  return (
    <View
      style={[
        styles.card,
        highlighted && { borderColor: highlightColor, borderWidth: 1.5 },
        style,
      ]}
    >
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.white,
    borderRadius: 14,
    padding: 14,
    borderWidth: 1,
    borderColor: colors.border,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOpacity: 0.04,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 2 },
    elevation: 1,
  },
});