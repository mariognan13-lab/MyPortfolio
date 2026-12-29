import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: './tests',
  globalSetup: './tests/server.ts',
  use: { baseURL: 'http://127.0.0.1:3178/MyPortfolio/', reducedMotion: 'reduce' },
});
