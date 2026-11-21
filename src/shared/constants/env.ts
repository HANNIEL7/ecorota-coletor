export const env = {
  apiUrl: process.env.EXPO_PUBLIC_API_URL ?? '',
  useMocks: process.env.EXPO_PUBLIC_USE_MOCKS !== 'false',
} as const;