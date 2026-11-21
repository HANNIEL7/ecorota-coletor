import React from 'react';
import { Linking, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Building2, Clock, Navigation } from 'lucide-react-native';
import { PontoDeColeta } from '@domain/entities/PontoDeColeta';
import { formatarDistancia } from '@shared/utils/formatters';
import { urlRotaExterna } from '@shared/utils/navegacao';
import { Card } from '../../../components/Card/Card';
import { colors } from '../../../theme/colors';
import { PointMap } from '../../../components/MapView/MapView';

export function LocalCard({ ponto }: { ponto: PontoDeColeta }) {
  const titulo = ponto.complemento ? `${ponto.endereco} - ${ponto.complemento}` : ponto.endereco;
  const regiao = [ponto.bairro, ponto.zona].filter(Boolean).join(' | ');
  const janela = ponto.janelaAtendimento;

  return (
    <Card>
      <View style={styles.topRow}>
        <View style={styles.tipoRow}>
          <Building2 size={16} color={colors.primary} />
          <Text style={styles.tipo}>{ponto.tipoLocal ?? 'Ponto de coleta'}</Text>
        </View>
        {janela && (
          <View style={styles.janela}>
            <Clock size={12} color={colors.textSecondary} />
            <Text style={styles.janelaText}>
              {janela.inicio} - {janela.fim}
            </Text>
          </View>
        )}
      </View>

      <Text style={styles.titulo}>{titulo}</Text>
      {regiao ? <Text style={styles.regiao}>{regiao}</Text> : null}

      <View style={styles.mapa}>
        <PointMap coordenadas={ponto.coordenadas} />

        {ponto.distanciaMetros !== undefined && (
          <View style={styles.chipDistancia}>
            <Text style={styles.chipDistanciaText}>
              {formatarDistancia(ponto.distanciaMetros)} até o local
            </Text>
          </View>
        )}
        <TouchableOpacity
          style={styles.abrirGps}
          onPress={() => Linking.openURL(urlRotaExterna(ponto.coordenadas))}
        >
          <Navigation size={12} color={colors.textPrimary} />
          <Text style={styles.abrirGpsText}>Abrir GPS</Text>
        </TouchableOpacity>
      </View>
    </Card>
  );
}

const styles = StyleSheet.create({
  topRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 },
  tipoRow: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  tipo: { fontSize: 13, fontWeight: '700', color: colors.primary },
  janela: {
    flexDirection: 'row', alignItems: 'center', gap: 4,
    backgroundColor: '#EEF1F3', borderRadius: 8, paddingHorizontal: 8, paddingVertical: 4,
  },
  janelaText: { fontSize: 11, fontWeight: '600', color: colors.textSecondary },
  titulo: { fontSize: 20, fontWeight: '800', color: colors.textPrimary, marginBottom: 2 },
  regiao: { fontSize: 13, color: colors.textSecondary, marginBottom: 10 },
  mapa: { height: 120, borderRadius: 10, overflow: 'hidden', backgroundColor: '#E5E7EB' },
  chipDistancia: {
    position: 'absolute', left: 8, bottom: 8,
    backgroundColor: 'rgba(0,0,0,0.65)', borderRadius: 8, paddingHorizontal: 8, paddingVertical: 4,
  },
  chipDistanciaText: { color: colors.white, fontSize: 11, fontWeight: '600' },
  abrirGps: {
    position: 'absolute', right: 8, bottom: 8, flexDirection: 'row', alignItems: 'center', gap: 4,
    backgroundColor: colors.white, borderRadius: 8, paddingHorizontal: 10, paddingVertical: 6,
  },
  abrirGpsText: { fontSize: 11, fontWeight: '700', color: colors.textPrimary },
});