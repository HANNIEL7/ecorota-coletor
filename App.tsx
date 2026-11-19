import React, { useMemo, useState } from 'react';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { StatusBar, View, Text, StyleSheet } from 'react-native';

import { StatusPonto } from './src/domain/value-objects/StatusPonto';
import { AppHeader } from './src/presentation/components/AppHeader/AppHeader';
import { BottomNav } from './src/presentation/components/BottomNav/BottomNav';
import { OfflineBanner } from './src/presentation/components/OfflineBanner/OfflineBanner';
import { IdentificacaoTurnoScreen } from './src/presentation/screens/IdentificacaoTurno/IdentificacaoTurnoScreen';
import { useRotaStore } from './src/presentation/store/rotaStore';
import { colors } from './src/presentation/theme/colors';

type TabKey = 'minhaRota' | 'pontoAtual' | 'historico' | 'perfil';

function RotaAtivaScreen({ onSync }: { onSync: () => void }) {
  const [activeTab, setActiveTab] = useState<TabKey>('minhaRota');
  const { rota, online } = useRotaStore();
  const pontosConcluidos = useMemo(
    () => rota.pontos.filter((ponto) => ponto.status === StatusPonto.RETIRADO).length,
    [rota.pontos],
  );

  return (
    <View style={styles.app}>
      <AppHeader
        badgeLabel={online ? 'ONLINE' : 'OFFLINE'}
        subtitle={`${rota.equipeNome} · ${rota.veiculo}`}
        onSyncPress={onSync}
      />
      <OfflineBanner visible={!online} />
      <View style={styles.content}>
        <Text style={styles.title}>Minha rota</Text>
        <Text style={styles.subtitle}>
          Acompanhe os pontos programados e registre as coletas realizadas.
        </Text>
        <View style={styles.card}>
          <Text style={styles.kicker}>PROGRESSO DA ROTA</Text>
          <Text style={styles.progress}>
            {pontosConcluidos} de {rota.pontos.length} pontos concluídos
          </Text>
          <Text style={styles.routeStatus}>
            {online ? 'Sincronização ativa' : 'Alterações salvas localmente'}
          </Text>
        </View>
      </View>
      <BottomNav active={activeTab} onChange={setActiveTab} />
    </View>
  );
}

export default function App() {
  const [turnoIniciado, setTurnoIniciado] = useState(false);
  const { online, setOnline } = useRotaStore();

  const iniciarTurno = (modoOffline = false) => {
    if (modoOffline) {
      setOnline(false);
    }
    setTurnoIniciado(true);
  };

  const sincronizar = () => {
    setOnline(true);
  };

  return (
    <SafeAreaProvider>
      <StatusBar barStyle="dark-content" />
      {turnoIniciado ? (
        <RotaAtivaScreen onSync={sincronizar} />
      ) : (
        <View style={styles.app}>
          <OfflineBanner visible={!online} />
          <IdentificacaoTurnoScreen
            onIniciarRota={() => iniciarTurno()}
            onIniciarOffline={() => iniciarTurno(true)}
          />
        </View>
      )}
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  app: {
    flex: 1,
    backgroundColor: colors.background,
  },
  content: {
    flex: 1,
    padding: 16,
  },
  title: {
    color: colors.textPrimary,
    fontSize: 24,
    fontWeight: '800',
    marginBottom: 4,
  },
  subtitle: {
    color: colors.textSecondary,
    fontSize: 14,
    lineHeight: 20,
    marginBottom: 20,
  },
  card: {
    backgroundColor: colors.white,
    borderColor: colors.border,
    borderRadius: 12,
    borderWidth: 1,
    padding: 16,
  },
  kicker: {
    color: colors.textSecondary,
    fontSize: 11,
    fontWeight: '700',
    marginBottom: 8,
  },
  progress: {
    color: colors.textPrimary,
    fontSize: 20,
    fontWeight: '700',
  },
  routeStatus: {
    color: colors.primary,
    fontSize: 12,
    marginTop: 8,
  },
});
