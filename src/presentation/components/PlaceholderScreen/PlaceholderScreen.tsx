import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { colors } from '../../theme/colors';
import { Button } from '../Button/Button';

interface PlaceholderScreenProps {
  titulo: string;
  descricao?: string;
  onVoltar?: () => void;
}

export function PlaceholderScreen({ titulo, descricao, onVoltar }: PlaceholderScreenProps) {
  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>{titulo}</Text>
      {descricao ? <Text style={styles.descricao}>{descricao}</Text> : null}
      {onVoltar ? (
        <View style={styles.botao}>
          <Button label="Voltar" variant="neutralOutline" onPress={onVoltar} />
        </View>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
    backgroundColor: colors.background,
  },
  titulo: { fontSize: 20, fontWeight: '800', color: colors.textPrimary, marginBottom: 6 },
  descricao: { fontSize: 13, color: colors.textSecondary, textAlign: 'center', marginBottom: 16 },
  botao: { alignSelf: 'stretch' },
});