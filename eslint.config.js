const { defineConfig } = require('eslint/config');
const expoConfig = require('eslint-config-expo/flat');
const prettier = require('eslint-config-prettier');

const proibir = (nivel, grupos, message) => ({
  'no-restricted-imports': [nivel, { patterns: [{ group: grupos, message }] }],
});

module.exports = defineConfig([
  expoConfig,
  prettier,
  { ignores: ['dist/*', 'coverage/*', '.expo/*', 'node_modules/*'] },

  // Domain: TypeScript puro, sem frameworks nem outras camadas
  {
    files: ['src/domain/**/*.{ts,tsx}'],
    rules: proibir(
      'error',
      [
        'react',
        'react-native*',
        'expo*',
        'zustand',
        'axios',
        '@tanstack/*',
        '@application/*',
        '@infra/*',
        '@presentation/*',
      ],
      'A camada domain não pode depender de frameworks nem de outras camadas.',
    ),
  },

  // Application: só conhece o domain
  {
    files: ['src/application/**/*.{ts,tsx}'],
    rules: proibir(
      'error',
      ['react', 'react-native*', 'expo*', '@infra/*', '@presentation/*'],
      'A camada application só pode depender do domain.',
    ),
  },

  // Presentation: deve usar casos de uso, não a infra (aviso, pois a store ainda lê o mock)
  {
    files: ['src/presentation/**/*.{ts,tsx}'],
    rules: proibir(
      'warn',
      ['@infra/*'],
      'Presentation deve usar casos de uso (application), não a infra. Pendência temporária: store com mock.',
    ),
  },
]);