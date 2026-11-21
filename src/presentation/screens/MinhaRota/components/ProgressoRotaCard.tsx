import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Clock, Hourglass } from 'lucide-react-native';
import { Card } from '../../../components/Card/Card';
import { ProgressBar } from '../../../components/ProgressBar/ProgressBar';
import { StatusBadge } from '../../../components/StatusBadge/StatusBadge';
import { StatCard } from '../../../components/StatCard/StatCard';
import { colors } from '../../../theme/colors';

interface Props {
  concluidos: number;
  total: number;
  percent: number;
  tempoDecorrido: string; // "3h 15m"
  volumeTon: number;
}

export function ProgressoRotaCard({ concluidos, total, percent, tempoDecorrido, volumeTon }: Props) {
  return (
    <Card>
      <Text style={styles.kicker}>PROGRESSO DA ROTA</Text>
      <View style={styles.row}>
        <Text style={styles.count}>
          {concluidos} <Text style={styles.countSuffix}>de {total} pontos</Text>
        </Text>
        <View style={{ alignItems: 'flex-end' }}>
          <StatusBadge label={`${percent}%`} variant="success" />
          <Text style={styles.ritmo}>Em ritmo ideal</Text>
        </View>
      </View>
      <ProgressBar percent={percent} />
      <View style={styles.stats}>
        <StatCard
          icon={<Clock size={20} color={colors.info} />}
          label="Tempo decorrido"
          value={tempoDecorrido}
        />
        <StatCard
          icon={<Hourglass size={20} color={colors.info} />}
          label="Volume recolhido"
          value={volumeTon.toFixed(1)}
          unit="ton"
        />
      </View>
    </Card>
  );
}

const styles = StyleSheet.create({
  kicker: { fontSize: 10, fontWeight: '800', color: colors.textSecondary, marginBottom: 4 },
  row: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 },
  count: { fontSize: 24, fontWeight: '800', color: colors.textPrimary },
  countSuffix: { fontSize: 14, fontWeight: '500' },
  ritmo: { fontSize: 10, color: colors.primary, marginTop: 2 },
  stats: { flexDirection: 'row', gap: 8, marginTop: 12 },
});