import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { Hourglass, Leaf, Recycle, Trash2 } from 'lucide-react-native';
import { ROTULO_RESIDUO, TipoResiduo } from '@domain/value-objects/TipoResiduo';
import { StatCard } from '../../../components/StatCard/StatCard';
import { StatusBadge } from '../../../components/StatusBadge/StatusBadge';
import { colors } from '../../../theme/colors';

interface Props {
  tipo: TipoResiduo;
  classe?: string;
  materiais?: string;
  conteineres: number;
  cargaKg: number;
}

const icones = { reciclavel: Recycle, organico: Leaf, rejeito: Trash2 } as const;

export function ResiduoCard({ tipo, classe, materiais, conteineres, cargaKg }: Props) {
  const Icone = icones[tipo];
  return (
    <View style={styles.wrap}>
      <View style={styles.header}>
        <View style={styles.iconBox}>
          <Icone size={22} color={colors.primaryDark} />
        </View>
        <View style={{ flex: 1 }}>
          <Text style={styles.kicker}>RESÍDUO SELECIONADO</Text>
          <Text style={styles.titulo}>{ROTULO_RESIDUO[tipo]}</Text>
        </View>
        {classe ? <StatusBadge label={classe} variant="info" /> : null}
      </View>

      {materiais ? (
        <View style={styles.materiais}>
          <Text style={styles.materiaisText}>{materiais}</Text>
        </View>
      ) : null}

      <View style={styles.stats}>
        <StatCard
          icon={<Trash2 size={18} color={colors.info} />}
          label="Contêineres"
          value={String(conteineres)}
          unit="padrão"
        />
        <StatCard
          icon={<Hourglass size={18} color={colors.info} />}
          label="Carga estimada"
          value={`~${cargaKg}`}
          unit="kg"
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    backgroundColor: colors.infoLight, borderRadius: 14, padding: 12, marginBottom: 12,
    borderWidth: 1, borderColor: '#BFDBFE',
  },
  header: { flexDirection: 'row', alignItems: 'center', gap: 10, marginBottom: 10 },
  iconBox: {
    width: 40, height: 40, borderRadius: 10, backgroundColor: '#BBF7D0',
    alignItems: 'center', justifyContent: 'center',
  },
  kicker: { fontSize: 10, fontWeight: '800', color: colors.textSecondary },
  titulo: { fontSize: 18, fontWeight: '800', color: colors.textPrimary },
  materiais: { backgroundColor: colors.white, borderRadius: 10, padding: 10, marginBottom: 10 },
  materiaisText: { fontSize: 13, color: colors.textPrimary },
  stats: { flexDirection: 'row', gap: 8 },
});