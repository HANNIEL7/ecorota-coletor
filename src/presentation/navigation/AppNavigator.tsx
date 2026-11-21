import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import {
  createNativeStackNavigator,
  NativeStackScreenProps,
} from '@react-navigation/native-stack';
import { PlaceholderScreen } from '../components/PlaceholderScreen/PlaceholderScreen';
import { IdentificacaoTurnoScreen } from '../screens/IdentificacaoTurno/IdentificacaoTurnoScreen';
import { useRotaStore } from '../store/rotaStore';
import { MainTabs } from './MainTabs';
import type { RootStackParamList } from './types';

const Stack = createNativeStackNavigator<RootStackParamList>();

type Props<T extends keyof RootStackParamList> = NativeStackScreenProps<RootStackParamList, T>;

function IdentificacaoTurnoRoute({ navigation }: Props<'IdentificacaoTurno'>) {
  return (
    <IdentificacaoTurnoScreen
      onIniciarRota={() => {
        useRotaStore.getState().setOnline(true);
        navigation.replace('Main');
      }}
      onIniciarOffline={() => {
        useRotaStore.getState().setOnline(false);
        navigation.replace('Main');
      }}
    />
  );
}

function DetalhePontoRoute({ navigation, route }: Props<'DetalhePonto'>) {
  return (
    <PlaceholderScreen
      titulo="Detalhe do Ponto"
      descricao={`Ponto ${route.params.pontoId}. Tela em desenvolvimento.`}
      onVoltar={() => navigation.goBack()}
    />
  );
}

function ReportarOcorrenciaRoute({ navigation, route }: Props<'ReportarOcorrencia'>) {
  return (
    <PlaceholderScreen
      titulo="Reportar Ocorrência"
      descricao={`Ponto ${route.params.pontoId}. Tela em desenvolvimento.`}
      onVoltar={() => navigation.goBack()}
    />
  );
}

function FechamentoRotaRoute({ navigation }: Props<'FechamentoRota'>) {
  return (
    <PlaceholderScreen
      titulo="Fechamento de Rota"
      descricao="Tela em desenvolvimento."
      onVoltar={() => navigation.goBack()}
    />
  );
}

export function AppNavigator() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="IdentificacaoTurno" screenOptions={{ headerShown: false }}>
        <Stack.Screen name="IdentificacaoTurno" component={IdentificacaoTurnoRoute} />
        <Stack.Screen name="Main" component={MainTabs} />
        <Stack.Screen name="DetalhePonto" component={DetalhePontoRoute} />
        <Stack.Screen name="ReportarOcorrencia" component={ReportarOcorrenciaRoute} />
        <Stack.Screen name="FechamentoRota" component={FechamentoRotaRoute} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}