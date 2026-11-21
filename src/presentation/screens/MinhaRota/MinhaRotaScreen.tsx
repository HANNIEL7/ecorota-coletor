import React, { useMemo, useState } from 'react';
import { Linking, StyleSheet, View } from 'react-native';
import { PontoDeColeta } from '@domain/entities/PontoDeColeta';
import { percentualConcluido, pontosConcluidos, proximoPonto } from '@domain/rules/RotaRules';
import { StatusPonto } from '@domain/value-objects/StatusPonto';
import { formatarDuracao } from '@shared/utils/formatters';
import { urlRotaExterna } from '@shared/utils/navegacao';
import { AppHeader } from '../../components/AppHeader/AppHeader';
import { OfflineBanner } from '../../components/OfflineBanner/OfflineBanner';
import { PlaceholderScreen } from '../../components/PlaceholderScreen/PlaceholderScreen';
import { useRotaStore } from '../../store/rotaStore';
import { colors } from '../../theme/colors';
import { MapaRota } from './components/MapaRota';
import { ProgressoRotaCard } from './components/ProgressoRotaCard';
import { ProximoPontoSheet } from './components/ProximoPontoSheet';

interface Props {
  onAbrirPonto: (pontoId: string) => void;
  onReportar: (pontoId: string) => void;
}

export function MinhaRotaScreen({ onAbrirPonto, onReportar }: Props) {
  const rota = useRotaStore((s) => s.rota);
  const online = useRotaStore((s) => s.online);
  const erro = useRotaStore((s) => s.erro);
  const [selecionadoId, setSelecionadoId] = useState<string | undefined>();

  const proximo = useMemo(() => (rota ? proximoPonto(rota) : undefined), [rota]);

  if (!rota) return <PlaceholderScreen titulo={erro ?? 'Carregando rota...'} />;

  const selecionado = rota.pontos.find((p) => p.id === selecionadoId);
  const ponto = selecionado && selecionado.status !== StatusPonto.RETIRADO ? selecionado : proximo;

  const abrirGpsExterno = (p: PontoDeColeta) => Linking.openURL(urlRotaExterna(p.coordenadas));

  return (
    <View style={styles.screen}>
      <AppHeader badgeLabel="OPERACIONAL" subtitle={`${rota.equipeNome} • ${rota.veiculo}`} />
      <OfflineBanner visible={!online} />

      <View style={styles.progressWrap}>
        <ProgressoRotaCard
          concluidos={pontosConcluidos(rota)}
          total={rota.pontos.length}
          percent={percentualConcluido(rota)}
          tempoDecorrido={formatarDuracao(rota.tempoDecorridoMin)}
          volumeTon={rota.volumeRecolhidoTon}
        />
      </View>

      <View style={styles.mapArea}>
        <MapaRota
          pontos={rota.pontos}
          pontoSelecionadoId={ponto?.id}
          onSelectPonto={(p) => setSelecionadoId(p.id)}
        />
        {ponto && (
          <ProximoPontoSheet
            ponto={ponto}
            onIrParaPonto={() => onAbrirPonto(ponto.id)}
            onGpsExterno={() => abrirGpsExterno(ponto)}
            onReportar={() => onReportar(ponto.id)}
            onVerInstrucoes={() => onAbrirPonto(ponto.id)}
          />
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background },
  progressWrap: { paddingHorizontal: 12, paddingTop: 12, zIndex: 2 },
  mapArea: { flex: 1 },
});