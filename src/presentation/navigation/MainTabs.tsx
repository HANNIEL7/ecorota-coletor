import React from 'react';
import {
  BottomTabNavigationProp,
  BottomTabScreenProps,
  createBottomTabNavigator,
} from '@react-navigation/bottom-tabs';
import {
  CompositeNavigationProp,
  CompositeScreenProps,
  useNavigation,
} from '@react-navigation/native';
import type {
  NativeStackNavigationProp,
  NativeStackScreenProps,
} from '@react-navigation/native-stack';
import { proximoPonto } from '@domain/rules/RotaRules';
import { BottomNav, TabKey } from '../components/BottomNav/BottomNav';
import { PlaceholderScreen } from '../components/PlaceholderScreen/PlaceholderScreen';
import { DetalhePontoScreen } from '../screens/DetalhePonto/DetalhePontoScreen';
import { MinhaRotaScreen } from '../screens/MinhaRota/MinhaRotaScreen';
import { useRotaStore } from '../store/rotaStore';
import type { MainTabParamList, RootStackParamList } from './types';

const Tab = createBottomTabNavigator<MainTabParamList>();

const rotaParaChave: Record<keyof MainTabParamList, TabKey> = {
  MinhaRota: 'minhaRota',
  PontoAtual: 'pontoAtual',
  Historico: 'historico',
  Perfil: 'perfil',
};

const chaveParaRota: Record<TabKey, keyof MainTabParamList> = {
  minhaRota: 'MinhaRota',
  pontoAtual: 'PontoAtual',
  historico: 'Historico',
  perfil: 'Perfil',
};

type TabNav = CompositeNavigationProp<
  BottomTabNavigationProp<MainTabParamList>,
  NativeStackNavigationProp<RootStackParamList>
>;

function MinhaRotaRoute() {
  const navigation = useNavigation<TabNav>();
  return (
    <MinhaRotaScreen
      onAbrirPonto={(pontoId) => navigation.navigate('PontoAtual', { pontoId })}
      onReportar={(pontoId) => navigation.navigate('ReportarOcorrencia', { pontoId })}
    />
  );
}

type PontoAtualProps = CompositeScreenProps<
  BottomTabScreenProps<MainTabParamList, 'PontoAtual'>,
  NativeStackScreenProps<RootStackParamList>
>;

function PontoAtualRoute({ navigation, route }: PontoAtualProps) {
  const rota = useRotaStore((s) => s.rota);
  const pontoId = route.params?.pontoId ?? (rota ? proximoPonto(rota)?.id : undefined);

  if (!pontoId) {
    return (
      <PlaceholderScreen
        titulo="Nenhum ponto pendente"
        descricao="Todos os pontos da rota foram concluídos."
      />
    );
  }

  return (
    <DetalhePontoScreen
      key={pontoId} // zera foto e erros ao trocar de ponto
      pontoId={pontoId}
      onVoltar={() => navigation.navigate('MinhaRota')}
      onReportar={(id) => navigation.navigate('ReportarOcorrencia', { pontoId: id })}
      onConcluido={() => {
        navigation.setParams({ pontoId: undefined });
        navigation.navigate('MinhaRota');
      }}
    />
  );
}

const HistoricoRoute = () => (
  <PlaceholderScreen titulo="Histórico Operacional" descricao="Tela em desenvolvimento." />
);
const PerfilRoute = () => (
  <PlaceholderScreen titulo="Perfil" descricao="Tela em desenvolvimento." />
);

export function MainTabs() {
  return (
    <Tab.Navigator
      screenOptions={{ headerShown: false }}
      tabBar={({ state, navigation }) => (
        <BottomNav
          active={rotaParaChave[state.routeNames[state.index] as keyof MainTabParamList]}
          onChange={(chave) => navigation.navigate(chaveParaRota[chave])}
        />
      )}
    >
      <Tab.Screen name="MinhaRota" component={MinhaRotaRoute} />
      <Tab.Screen name="PontoAtual" component={PontoAtualRoute} />
      <Tab.Screen name="Historico" component={HistoricoRoute} />
      <Tab.Screen name="Perfil" component={PerfilRoute} />
    </Tab.Navigator>
  );
}