import { test, expect } from '@playwright/test';
import { login, logout, MATT_EMAIL, MATT_PASSWORD, MEGAN_EMAIL, MEGAN_PASSWORD } from './helpers/auth';

test.describe('Authentication', () => {
  test.use({ storageState: { cookies: [], origins: [] } }); // start unauthenticated

  test('shows login screen on first visit', async ({ page }) => {
    await page.goto('/');
    await expect(page.locator('input[type="email"]')).toBeVisible();
    await expect(page.locator('input[type="password"]')).toBeVisible();
  });

  test('rejects wrong password', async ({ page }) => {
    await page.goto('/');
    await page.fill('input[type="email"]', MATT_EMAIL);
    await page.fill('input[type="password"]', 'wrongpassword!');
    await page.click('button[type="submit"], button:has-text("Sign in"), button:has-text("Log in")');
    // Should show an error and NOT navigate to the app
    await expect(page.locator('text=/invalid|incorrect|wrong|error/i')).toBeVisible({ timeout: 8_000 });
    await expect(page.locator('input[type="email"]')).toBeVisible();
  });

  test('Matt can log in successfully', async ({ page }) => {
    await login(page, MATT_EMAIL, MATT_PASSWORD);
    // Bottom nav should be visible, confirming we're in the app
    await expect(page.locator('text=Focus')).toBeVisible();
  });

  test('Megan can log in successfully', async ({ page }) => {
    await login(page, MEGAN_EMAIL, MEGAN_PASSWORD);
    await expect(page.locator('text=Focus')).toBeVisible();
  });

  test('sign out returns to login screen', async ({ page }) => {
    await login(page, MATT_EMAIL, MATT_PASSWORD);
    await logout(page);
    await expect(page.locator('input[type="email"]')).toBeVisible();
  });

  test('protected routes redirect unauthenticated users to login', async ({ page }) => {
    await page.goto('/focus');
    await expect(page.locator('input[type="email"]')).toBeVisible();
  });
});
