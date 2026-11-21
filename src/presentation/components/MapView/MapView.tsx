import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { PontoDeColeta } from '@domain/entities/PontoDeColeta';
import { colors } from '../../theme/colors';

export function MapViewPlaceholder() {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>Mapa disponível no aplicativo móvel</Text>
    </View>
  );
}

export function RotaMap(_: {
  pontos: PontoDeColeta[];
  pontoSelecionadoId?: string;
  onSelectPonto: (ponto: PontoDeColeta) => void;
}) {
  return <MapViewPlaceholder />;
}

export function PointMap(_: { coordenadas: { latitude: number; longitude: number } }) {
  return <MapViewPlaceholder />;
}

const styles = StyleSheet.create({
  container: {
    ...StyleSheet.absoluteFill,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#E5E7EB',
    padding: 16,
  },
  text: { color: colors.textSecondary, fontSize: 12, textAlign: 'center' },
});
