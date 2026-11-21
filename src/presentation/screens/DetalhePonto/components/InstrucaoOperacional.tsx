import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { Info } from 'lucide-react-native';
import { colors } from '../../../theme/colors';

interface Props {
  instrucao: string;
  contato?: string;
}

export function InstrucaoOperacional({ instrucao, contato }: Props) {
  return (
    <View style={styles.box}>
      <Info size={18} color={colors.warning} />
      <View style={{ flex: 1 }}>
        <Text style={styles.kicker}>INSTRUÇÃO OPERACIONAL</Text>
        <Text style={styles.texto}>{instrucao}</Text>
        {contato ? <Text style={styles.contato}>{contato}</Text> : null}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  box: {
    flexDirection: 'row', gap: 10, backgroundColor: colors.warningLight, borderRadius: 14,
    padding: 12, marginBottom: 12, borderWidth: 1, borderColor: '#FCD9A8',
  },
  kicker: { fontSize: 10, fontWeight: '800', color: colors.warning, marginBottom: 2 },
  texto: { fontSize: 14, fontWeight: '700', color: colors.textPrimary },
  contato: { fontSize: 12, color: colors.textSecondary, marginTop: 2 },
});