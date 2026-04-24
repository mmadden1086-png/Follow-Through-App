import { Page } from '@playwright/test';

export const MATT_EMAIL = process.env.MATT_EMAIL ?? '';
export const MATT_PASSWORD = process.env.MATT_PASSWORD ?? '';
export const MEGAN_EMAIL = process.env.MEGAN_EMAIL ?? '';
export const MEGAN_PASSWORD = process.env.MEGAN_PASSWORD ?? '';

export async function login(page: Page, email: string, password: string) {
  await page.goto('/');
  // Wait for auth screen — adjust selector to match your login form
  await page.waitForSelector('input[type="email"], input[placeholder*="email" i]', { timeout: 10_000 });
  await page.fill('input[type="email"], input[placeholder*="email" i]', email);
  await page.fill('input[type="password"]', password);
  await page.click('button[type="submit"], button:has-text("Sign in"), button:has-text("Log in")');
  // Wait for the app shell (bottom nav) to confirm successful login
  await page.waitForSelector('nav, [role="navigation"], [data-testid="bottom-nav"]', { timeout: 15_000 });
}

export async function logout(page: Page) {
  await page.click('button:has-text("Menu"), [href*="menu"], [data-tab="menu"]');
  await page.click('button:has-text("Sign out"), button:has-text("Logout")');
  await page.waitForSelector('input[type="email"]', { timeout: 10_000 });
}

/** Navigate to a tab by label. */
export async function goToTab(page: Page, tab: 'Focus' | 'Tasks' | 'Dates' | 'Activity' | 'Menu') {
  await page.click(`[role="navigation"] >> text="${tab}", nav >> text="${tab}", [data-tab="${tab.toLowerCase()}"]`);
  await page.waitForTimeout(400); // allow route transition
}
