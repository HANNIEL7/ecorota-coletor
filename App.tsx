import React, { useEffect } from 'react';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { StatusBar } from 'react-native';
import { montarDependencias } from './src/composition/container';
import { AppNavigator } from './src/presentation/navigation/AppNavigator';

export default function App() {
  useEffect(() => {
    montarDependencias();
  }, []);

  return (
    <SafeAreaProvider>
      <StatusBar barStyle="dark-content" />
      <AppNavigator />
    </SafeAreaProvider>
  );
}
