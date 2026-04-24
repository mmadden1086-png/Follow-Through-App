import { defineConfig, devices } from '@playwright/test';
import * as dotenv from 'dotenv';

dotenv.config();

export default defineConfig({
  testDir: './tests',
  timeout: 30_000,
  expect: { timeout: 8_000 },
  fullyParallel: false, // Firebase rate limits; run serially by default
  retries: 1,
  workers: 1,
  reporter: [['html', { open: 'never' }], ['list']],

  use: {
    baseURL: 'https://follow-through-87d50.web.app',
    // Mobile-first app — test at iPhone 14 dimensions
    viewport: { width: 390, height: 844 },
    userAgent: devices['iPhone 14'].userAgent,
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
    trace: 'retain-on-failure',
  },

  projects: [
    // Auth setup runs once and saves storage state for reuse
    {
      name: 'setup',
      testMatch: '**/auth.setup.ts',
    },
    {
      name: 'matt',
      dependencies: ['setup'],
      use: {
        storageState: '.auth/matt.json',
      },
    },
  ],
});
