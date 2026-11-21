import React from 'react';
import MapView, { Marker, Polyline } from 'react-native-maps';
import { PontoDeColeta } from '@domain/entities/PontoDeColeta';
import { StatusPonto } from '@domain/value-objects/StatusPonto';
import { colors } from '../../theme/colors';

const corPorStatus: Record<StatusPonto, string> = {
  [StatusPonto.PENDENTE]: '#9CA3AF',
  [StatusPonto.RETIRADO]: colors.primary,
  [StatusPonto.PROBLEMA]: colors.danger,
  [StatusPonto.EXTRA]: colors.warning,
};

export function RotaMap({
  pontos,
  pontoSelecionadoId,
  onSelectPonto,
}: {
  pontos: PontoDeColeta[];
  pontoSelecionadoId?: string;
  onSelectPonto: (ponto: PontoDeColeta) => void;
}) {
  const inicial = pontos[0]?.coordenadas;
  return (
    <MapView
      style={{ flex: 1 }}
      initialRegion={inicial ? { ...inicial, latitudeDelta: 0.02, longitudeDelta: 0.02 } : undefined}
      showsUserLocation
      toolbarEnabled={false}
    >
      <Polyline
        coordinates={pontos.map((p) => p.coordenadas)}
        strokeColor={colors.primaryDark}
        strokeWidth={3}
      />
      {pontos.map((p) => (
        <Marker
          key={p.id}
          coordinate={p.coordenadas}
          pinColor={corPorStatus[p.status]}
          opacity={p.id === pontoSelecionadoId ? 1 : 0.85}
          onPress={() => onSelectPonto(p)}
        />
      ))}
    </MapView>
  );
}

export function PointMap({ coordenadas }: { coordenadas: { latitude: number; longitude: number } }) {
  return (
    <MapView
      style={{ flex: 1 }}
      initialRegion={{ ...coordenadas, latitudeDelta: 0.004, longitudeDelta: 0.004 }}
      scrollEnabled={false}
      zoomEnabled={false}
      rotateEnabled={false}
      pitchEnabled={false}
      toolbarEnabled={false}
    >
      <Marker coordinate={coordenadas} />
    </MapView>
  );
}
