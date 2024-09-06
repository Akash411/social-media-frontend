import type { Config } from '@jest/types';


const config: Config.InitialOptions = {
  preset: 'ts-jest',
  testEnvironment: 'jest-environment-jsdom',
  testMatch: ['**/__tests__/**/*.test.[tj]s?(x)'],
  // testMatch: ['**/__tests__/**/*.test.ts'],
  // setupFilesAfterEnv: ['C:/Users/akash/Desktop/prj/typescript/ci-cd-testing/src/jest.setup.ts'],
  setupFilesAfterEnv: ['<rootDir>/src/jest.setup.ts'],
  // Other Jest configuration options
  moduleNameMapper: {
    '\\.css$': 'identity-obj-proxy',
  },
};

export default config;
