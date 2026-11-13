import React from 'react';
import { TouchableOpacity, Text, StyleSheet, ActivityIndicator } from 'react-native';
import { colors } from '../../theme/colors';

type ButtonVariant = 'primary' | 'dangerOutline' | 'neutralOutline' | 'navy';

interface ButtonProps {
  label: string;
  subLabel?: string; // ex: "Confirmação de 6 caçambas (~350 kg)"
  onPress: () => void;
  variant?: ButtonVariant;
  loading?: boolean;
  disabled?: boolean;
}

export function Button({ label, subLabel, onPress, variant = 'primary', loading, disabled }: ButtonProps) {
  const variantStyle = styles[variant];
  const textColor = variant === 'primary' || variant === 'navy' ? colors.white : styles[variant].borderColor;

  return (
    <TouchableOpacity
      style={[styles.base, variantStyle, disabled && styles.disabled]}
      onPress={onPress}
      disabled={disabled || loading}
      activeOpacity={0.8}
    >
      {loading ? (
        <ActivityIndicator color={textColor as string} />
      ) : (
        <>
          <Text style={[styles.label, { color: textColor }]}>{label}</Text>
          {subLabel && <Text style={[styles.subLabel, { color: textColor }]}>{subLabel}</Text>}
        </>
      )}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  base: {
    borderRadius: 12,
    paddingVertical: 14,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 10,
  },
  primary: { backgroundColor: colors.primary },
  navy: { backgroundColor: colors.navy },
  dangerOutline: { backgroundColor: colors.white, borderWidth: 1.5, borderColor: colors.danger },
  neutralOutline: { backgroundColor: colors.white, borderWidth: 1.5, borderColor: colors.border },
  disabled: { opacity: 0.5 },
  label: { fontSize: 15, fontWeight: '700' },
  subLabel: { fontSize: 11, fontWeight: '400', marginTop: 2, opacity: 0.85 },
});