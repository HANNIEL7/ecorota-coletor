import React, { useState } from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { ArrowLeft } from 'lucide-react-native';
import { buscarPonto } from '@domain/rules/RotaRules';
import { StatusPonto } from '@domain/value-objects/StatusPonto';
import { AppHeader } from '../../components/AppHeader/AppHeader';
import { Button } from '../../components/Button/Button';
import { PlaceholderScreen } from '../../components/PlaceholderScreen/PlaceholderScreen';
import { StatusBadge } from '../../components/StatusBadge/StatusBadge';
import { useFotoComprovante } from '../../hooks/useFotoComprovante';
import { useRotaStore } from '../../store/rotaStore';
import { colors } from '../../theme/colors';
import { ComprovanteVisual } from './components/ComprovanteVisual';
import { InstrucaoOperacional } from './components/InstrucaoOperacional';
import { LocalCard } from './components/LocalCard';
import { ResiduoCard } from './components/ResiduoCard';

const badgePorStatus = {
  [StatusPonto.PENDENTE]: { label: 'PENDENTE', variant: 'info' },
  [StatusPonto.RETIRADO]: { label: 'RETIRADO', variant: 'success' },
  [StatusPonto.PROBLEMA]: { label: 'COM PROBLEMA', variant: 'danger' },
  [StatusPonto.EXTRA]: { label: 'PONTO EXTRA', variant: 'warning' },
} as const;

interface Props {
  pontoId: string;
  onVoltar: () => void;
  onReportar: (pontoId: string) => void;
  onConcluido: () => void;
}

export function DetalhePontoScreen({ pontoId, onVoltar, onReportar, onConcluido }: Props) {
  const rota = useRotaStore((s) => s.rota);
  const marcarRetirado = useRotaStore((s) => s.marcarRetirado);
  const { fotoUri, erro: erroFoto, tirarFoto, removerFoto } = useFotoComprovante();
  const [salvando, setSalvando] = useState(false);
  const [erroSalvar, setErroSalvar] = useState<string | null>(null);

  const ponto = rota ? buscarPonto(rota, pontoId) : undefined;

  if (!rota || !ponto) {
    return <PlaceholderScreen titulo="Ponto não encontrado" onVoltar={onVoltar} />;
  }

  const badge = badgePorStatus[ponto.status];
  const jaColetado = ponto.status === StatusPonto.RETIRADO;

  const confirmar = async () => {
    setSalvando(true);
    setErroSalvar(null);
    try {
      await marcarRetirado(ponto.id, fotoUri);
      onConcluido();
    } catch {
      setErroSalvar('Não foi possível registrar a coleta. Tente novamente.');
    } finally {
      setSalvando(false);
    }
  };

  return (
    <View style={styles.screen}>
      <AppHeader badgeLabel="GPS ATIVO" />
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.tituloRow}>
          <TouchableOpacity style={styles.voltar} onPress={onVoltar} accessibilityLabel="Voltar">
            <ArrowLeft size={20} color={colors.textPrimary} />
          </TouchableOpacity>
          <View style={{ flex: 1 }}>
            <Text style={styles.titulo}>
              Ponto #{ponto.numero} <Text style={styles.tituloSufixo}>de {rota.pontos.length}</Text>
            </Text>
            <Text style={styles.subtitulo}>
              ROTA {rota.codigo} • SETOR {rota.setor.toUpperCase()}
            </Text>
          </View>
          <StatusBadge label={badge.label} variant={badge.variant} dot />
        </View>

        <LocalCard ponto={ponto} />

        <ResiduoCard
          tipo={ponto.tipoResiduoEsperado}
          classe={ponto.classeResiduo}
          materiais={ponto.materiaisAceitos}
          conteineres={ponto.conteineres}
          cargaKg={ponto.cargaEstimadaKg}
        />

        {ponto.instrucaoOperacional ? (
          <InstrucaoOperacional
            instrucao={ponto.instrucaoOperacional}
            contato={ponto.contatoOperacional}
          />
        ) : null}

        <ComprovanteVisual
          fotoUri={fotoUri}
          erro={erroFoto}
          onTirarFoto={tirarFoto}
          onRemover={removerFoto}
        />

        {erroSalvar ? <Text style={styles.erro}>{erroSalvar}</Text> : null}

        <Button
          label={jaColetado ? 'COLETA REGISTRADA' : 'MARCAR COMO RETIRADO'}
          subLabel={
            jaColetado
              ? undefined
              : `Confirmação de ${ponto.conteineres} caçambas (~${ponto.cargaEstimadaKg} kg)`
          }
          onPress={confirmar}
          loading={salvando}
          disabled={jaColetado}
        />
        <Button
          label="REPORTAR PROBLEMA"
          subLabel="Acesso bloqueado, lixeira vazia ou avarias"
          variant="dangerOutline"
          onPress={() => onReportar(ponto.id)}
        />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background },
  content: { padding: 12, paddingBottom: 24 },
  tituloRow: { flexDirection: 'row', alignItems: 'center', gap: 10, marginBottom: 12 },
  voltar: {
    width: 40, height: 40, borderRadius: 10, backgroundColor: colors.white,
    borderWidth: 1, borderColor: colors.border, alignItems: 'center', justifyContent: 'center',
  },
  titulo: { fontSize: 20, fontWeight: '800', color: colors.textPrimary },
  tituloSufixo: { fontSize: 13, fontWeight: '500', color: colors.textSecondary },
  subtitulo: { fontSize: 11, fontWeight: '700', color: colors.textSecondary },
  erro: { fontSize: 12, color: colors.danger, marginBottom: 8, textAlign: 'center' },
});