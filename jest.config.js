module.exports = {
  preset: 'ts-jest/presets/default-esm',
  testEnvironment: 'jsdom',
  testMatch: ['**/__tests__/**/*.test.ts?(x)'],
  extensionsToTreatAsEsm: ['.ts', '.tsx'],
  globals: {
    'ts-jest': {
      useESM: true,
      tsconfig: 'tsconfig.jest.json'
    }
  },
  transformIgnorePatterns: [
    'node_modules/(?!(\\@supabase\\/supabase-js|\\@supabase\\/realtime-js)/)'
  ]
};
