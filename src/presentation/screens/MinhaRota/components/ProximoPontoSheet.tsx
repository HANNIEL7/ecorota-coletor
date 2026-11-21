import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { AlertTriangle, ChevronDown } from 'lucide-react-native';
import { PontoDeColeta } from '@domain/entities/PontoDeColeta';
import { StatusBadge } from '../../../components/StatusBadge/StatusBadge';
import { Button } from '../../../components/Button/Button';
import { colors } from '../../../theme/colors';

interface Props {
  ponto: PontoDeColeta;
  onIrParaPonto: () => void;
  onGpsExterno: () => void;
  onReportar: () => void;
  onVerInstrucoes: () => void;
}

export function ProximoPontoSheet({
  ponto, onIrParaPonto, onGpsExterno, onReportar, onVerInstrucoes,
}: Props) {
  return (
    <View style={styles.sheet}>
      <View style={styles.topRow}>
        <Text style={styles.kicker}>PRÓXIMO PONTO IMEDIATO</Text>
        <StatusBadge label="Reciclável" variant="info" />
      </View>

      <View style={styles.infoRow}>
        <View style={{ flex: 1 }}>
          <Text style={styles.title}>
            Ponto {ponto.numero}
            {ponto.distanciaMetros ? (
              <Text style={styles.distance}> • {ponto.distanciaMetros} metros</Text>
            ) : null}
          </Text>
          <Text style={styles.address}>{ponto.endereco}</Text>
          <Text style={styles.detail}>
            {ponto.descricaoConteineres} • Est. {ponto.cargaEstimadaKg} kg
          </Text>
        </View>
        <TouchableOpacity style={styles.alertButton} onPress={onReportar}>
          <AlertTriangle size={20} color={colors.danger} />
        </TouchableOpacity>
      </View>

      <View style={styles.buttons}>
        <View style={{ flex: 1.3 }}>
          <Button label={`Ir para Ponto ${ponto.numero}`} onPress={onIrParaPonto} />
        </View>
        <View style={{ flex: 1 }}>
          <Button label="GPS Externo" variant="neutralOutline" onPress={onGpsExterno} />
        </View>
      </View>

      <TouchableOpacity style={styles.instrucoes} onPress={onVerInstrucoes}>
        <Text style={styles.instrucoesText}>Ver instruções específicas do local e fotos</Text>
        <ChevronDown size={14} color={colors.textSecondary} />
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  sheet: {
    position: 'absolute',
    left: 0, right: 0, bottom: 0,
    backgroundColor: colors.white,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    padding: 16,
    shadowColor: '#000',
    shadowOpacity: 0.12,
    shadowRadius: 10,
    elevation: 8,
  },
  topRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 },
  kicker: { fontSize: 10, fontWeight: '800', color: colors.textSecondary },
  infoRow: { flexDirection: 'row', alignItems: 'center', gap: 10, marginBottom: 12 },
  title: { fontSize: 20, fontWeight: '800', color: colors.textPrimary },
  distance: { fontSize: 12, fontWeight: '400', color: colors.textSecondary },
  address: { fontSize: 15, fontWeight: '600', color: colors.textPrimary },
  detail: { fontSize: 11, color: colors.textSecondary, marginTop: 2 },
  alertButton: {
    width: 44, height: 44, borderRadius: 10,
    alignItems: 'center', justifyContent: 'center',
    backgroundColor: colors.dangerLight,
    borderWidth: 1, borderColor: colors.danger,
  },
  buttons: { flexDirection: 'row', gap: 8 },
  instrucoes: { flexDirection: 'row', justifyContent: 'center', alignItems: 'center', gap: 4 },
  instrucoesText: { fontSize: 11, color: colors.textSecondary },
});