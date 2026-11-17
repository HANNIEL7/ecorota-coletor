import React, { useState } from 'react';
import { View, Text, TextInput, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { Badge as BadgeIcon, Truck, CheckCircle2, WifiOff } from 'lucide-react-native';
import { Card } from '../../components/Card/Card';
import { StatusBadge } from '../../components/StatusBadge/StatusBadge';
import { Button } from '../../components/Button/Button';
import { colors } from '../../theme/colors';
import { typography } from '../../theme/typography';

// Mock — depois substituído por infra/api/ColetorApi
const equipeMock = {
  nome: 'Equipe Sul 04 — Caminhão Ford (#ECO-88)',
  tanque: '85%',
  vistoriaPatio: 'OK',
  setorRota: 'Rota B - Centro & Vila Mariana',
  integrantes: [
    { nome: 'Marcos Antonio Barbosa', papel: 'Motorista', presente: true },
    { nome: 'Carlos M. Silva (Você)', papel: 'Coletor Líder', presente: true },
    { nome: 'Jorge Lucas de Freitas', papel: 'Coletor', presente: true },
  ],
};

export function IdentificacaoTurnoScreen({ onIniciarRota, onIniciarOffline }: {
  onIniciarRota: () => void;
  onIniciarOffline: () => void;
}) {
  const [matricula, setMatricula] = useState('COL-88421');
  const [episConfirmados, setEpisConfirmados] = useState(false);

  const todosPresentes = equipeMock.integrantes.every((i) => i.presente);

  return (
    <ScrollView style={styles.screen} contentContainerStyle={{ padding: 16 }}>
      {/* Cabeçalho de status */}
      <View style={styles.headerRow}>
        <StatusBadge label="Online" variant="success" dot />
        <StatusBadge label="Central Ativa" variant="neutral" />
        <StatusBadge label="Sex., 25 de set." variant="neutral" />
        <StatusBadge label="94%" variant="neutral" />
      </View>

      <Text style={styles.title}>Identificação do Turno</Text>
      <Text style={styles.subtitle}>
        Insira seu crachá e verifique sua equipe e veículo escalados.
      </Text>

      {/* Matrícula */}
      <Text style={styles.label}>Matrícula Funcional ou Crachá</Text>
      <View style={styles.inputRow}>
        <BadgeIcon size={16} color={colors.textSecondary} />
        <TextInput
          value={matricula}
          onChangeText={setMatricula}
          style={styles.input}
        />
        <TouchableOpacity><Text style={styles.trocarLink}>Trocar</Text></TouchableOpacity>
      </View>
      <Text style={styles.confirmadoText}>✓ Servidor Reconhecido: Carlos M. Silva</Text>

      {/* Equipe e veículo */}
      <Text style={styles.label}>Equipe Operacional & Veículo Alocado</Text>
      <Card>
        <View style={styles.rowIconText}>
          <Truck size={16} color={colors.textSecondary} />
          <Text style={styles.cardMainText}>{equipeMock.nome}</Text>
        </View>
        <Text style={styles.cardSubText}>
          Tanque: {equipeMock.tanque} · Vistoria Pátio: {equipeMock.vistoriaPatio}
        </Text>
      </Card>

      {/* Setor / Rota */}
      <Text style={styles.label}>Setor de Coleta / Rota Programada</Text>
      <Card>
        <Text style={styles.cardMainText}>{equipeMock.setorRota}</Text>
      </Card>

      {/* Equipe em escala */}
      <Card>
        <View style={styles.equipeHeaderRow}>
          <Text style={styles.equipeHeaderText}>
            EQUIPE EM ESCALA ({equipeMock.integrantes.length} INTEGRANTES)
          </Text>
          {todosPresentes && <StatusBadge label="100% Presentes" variant="success" />}
        </View>
        {equipeMock.integrantes.map((integrante) => (
          <View key={integrante.nome} style={styles.integranteRow}>
            <Text style={styles.integranteNome}>{integrante.nome}</Text>
            <StatusBadge
              label={integrante.papel}
              variant={integrante.papel === 'Motorista' ? 'info' : 'success'}
            />
          </View>
        ))}
      </Card>

      {/* Checklist EPI */}
      <TouchableOpacity
        style={styles.epiRow}
        onPress={() => setEpisConfirmados((prev) => !prev)}
      >
        <CheckCircle2
          size={20}
          color={episConfirmados ? colors.primary : colors.border}
          fill={episConfirmados ? colors.primary : 'transparent'}
        />
        <Text style={styles.epiText}>
          Declaro que toda a equipe está com os EPIs regulamentares (luvas anti-corte,
          botinas e coletes reflexivos).
        </Text>
      </TouchableOpacity>

      <Button
        label="INICIAR ROTA DO DIA"
        onPress={onIniciarRota}
        disabled={!episConfirmados}
      />
      <Button
        label="Iniciar no Modo Offline (Sem Rede)"
        variant="neutralOutline"
        onPress={onIniciarOffline}
      />

      <View style={styles.footerRow}>
        <Text style={styles.footerText}>★ Central 156</Text>
        <Text style={styles.footerText}>Garagem / Rádio</Text>
      </View>
      <Text style={styles.footerVersion}>
        EcoRota Coleta v3.4.2 · ID Terminal: #CX-9041{'\n'}
        Secretaria de Serviços Urbanos e Meio Ambiente · Todos os direitos reservados
      </Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background },
  headerRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 6, marginBottom: 14 },
  title: { ...typography.title, color: colors.textPrimary, marginBottom: 2 },
  subtitle: { ...typography.subtitle, color: colors.textSecondary, marginBottom: 16 },
  label: { fontSize: 12, fontWeight: '700', color: colors.textSecondary, marginBottom: 6, marginTop: 10 },
  inputRow: {
    flexDirection: 'row', alignItems: 'center', gap: 8,
    borderWidth: 1, borderColor: colors.border, borderRadius: 10, paddingHorizontal: 12,
    backgroundColor: colors.white, marginBottom: 4,
  },
  input: { flex: 1, paddingVertical: 10, fontSize: 14, color: colors.textPrimary },
  trocarLink: { color: colors.info, fontSize: 12, fontWeight: '600' },
  confirmadoText: { color: colors.primaryDark, fontSize: 12, marginBottom: 4 },
  rowIconText: { flexDirection: 'row', alignItems: 'center', gap: 6, marginBottom: 4 },
  cardMainText: { fontSize: 14, fontWeight: '600', color: colors.textPrimary },
  cardSubText: { fontSize: 12, color: colors.textSecondary },
  equipeHeaderRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 },
  equipeHeaderText: { fontSize: 11, fontWeight: '700', color: colors.textSecondary },
  integranteRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingVertical: 6 },
  integranteNome: { fontSize: 13, color: colors.textPrimary },
  epiRow: { flexDirection: 'row', alignItems: 'flex-start', gap: 8, marginVertical: 14 },
  epiText: { flex: 1, fontSize: 12, color: colors.textPrimary, lineHeight: 17 },
  footerRow: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 8 },
  footerText: { fontSize: 12, color: colors.textSecondary },
  footerVersion: { fontSize: 10, color: colors.textSecondary, textAlign: 'center', marginTop: 12 },
});