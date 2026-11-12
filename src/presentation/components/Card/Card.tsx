import React, {PropsWithChildren}from 'react';
import { View, ViewStyle, StyleSheet } from 'react-native';
import { colors } from '../../theme/colors';

interface CardProps {
  style?: ViewStyle;
  highlighted?: boolean;
  highlightColor?: string;
}

export function Card ({ children, style, highlighted, highlightColor = colors.danger}: PropsWithChildren<CardProps>) {
  return (
    <View style={[styles.card, style, highlighted && { borderColor: highlightColor, borderWidth: 1.5 },
      style,
    ]}>
      {children}
    </View>
  );
}