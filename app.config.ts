import type { ExpoConfig } from 'expo/config';

const config: ExpoConfig = {
  name: 'Ecorota Coletor',
  slug: 'ecorota-coletor',
  version: '1.0.0',
  orientation: 'portrait',
  userInterfaceStyle: 'light',
  extra: {
    apiUrl: process.env.EXPO_PUBLIC_API_URL,
    useMocks: process.env.EXPO_PUBLIC_USE_MOCKS === 'true',
  },
  android: {
    package: 'com.ecorota.coletor',
  },
  ios: {
    bundleIdentifier: 'com.ecorota.coletor',
  },
};

export default config;
