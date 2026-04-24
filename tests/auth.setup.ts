/**
 * Runs once before all tests. Logs in as Matt and saves storage state so
 * subsequent test files skip the login flow entirely.
 */
import { test as setup, expect } from '@playwright/test';
import * as fs from 'fs';
import { login, MATT_EMAIL, MATT_PASSWORD } from './helpers/auth';

const AUTH_FILE = '.auth/matt.json';

setup('authenticate as Matt', async ({ page }) => {
  if (!MATT_EMAIL || !MATT_PASSWORD) {
    throw new Error('Set MATT_EMAIL and MATT_PASSWORD in your .env file');
  }

  fs.mkdirSync('.auth', { recursive: true });
  await login(page, MATT_EMAIL, MATT_PASSWORD);
  await page.context().storageState({ path: AUTH_FILE });
});
