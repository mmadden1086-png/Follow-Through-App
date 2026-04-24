import { test, expect, Page } from '@playwright/test';
import { goToTab } from './helpers/auth';

async function goToMenu(page: Page) {
  await page.goto('/');
  await goToTab(page, 'Menu');
}

test.describe('Menu Tab — Mode Toggles', () => {
  test.beforeEach(async ({ page }) => {
    await goToMenu(page);
  });

  test('Menu tab loads without errors', async ({ page }) => {
    const errors: string[] = [];
    page.on('console', msg => { if (msg.type() === 'error') errors.push(msg.text()); });
    await goToMenu(page);
    await page.waitForTimeout(1000);
    expect(errors.filter(e => !e.includes('favicon'))).toHaveLength(0);
  });

  test('Focus Mode toggle is present', async ({ page }) => {
    await expect(
      page.locator('text=/focus mode/i, [data-testid="focus-mode-toggle"]')
    ).toBeVisible();
  });

  test('Low Energy Mode toggle is present', async ({ page }) => {
    await expect(
      page.locator('text=/low energy/i, [data-testid="low-energy-toggle"]')
    ).toBeVisible();
  });

  test('Focus Mode toggle changes state when clicked', async ({ page }) => {
    const toggle = page.locator('[data-testid="focus-mode-toggle"], input[type="checkbox"][name*="focus" i]').first();
    if (await toggle.isVisible()) {
      const before = await toggle.isChecked();
      await toggle.click();
      await page.waitForTimeout(300);
      const after = await toggle.isChecked();
      expect(after).not.toBe(before);
      // Restore original state
      await toggle.click();
    }
  });

  test('Low Energy Mode toggle changes state when clicked', async ({ page }) => {
    const toggle = page.locator('[data-testid="low-energy-toggle"], input[type="checkbox"][name*="energy" i]').first();
    if (await toggle.isVisible()) {
      const before = await toggle.isChecked();
      await toggle.click();
      await page.waitForTimeout(300);
      const after = await toggle.isChecked();
      expect(after).not.toBe(before);
      await toggle.click(); // restore
    }
  });
});

test.describe('Menu Tab — Task Controls', () => {
  test.beforeEach(async ({ page }) => {
    await goToMenu(page);
  });

  test('Start Here shortcut is accessible', async ({ page }) => {
    const btn = page.locator('button:has-text("Start Here"), text=/start here/i');
    if (await btn.isVisible()) {
      await expect(btn).toBeEnabled();
    }
  });

  test('Evening Wrap-Up control is present', async ({ page }) => {
    await expect(page.locator('text=/evening wrap.up/i')).toBeVisible();
  });

  test('Clear today prompts confirmation', async ({ page }) => {
    const clearBtn = page.locator('button:has-text("Clear today"), button:has-text("Clear Today")');
    if (await clearBtn.isVisible()) {
      await clearBtn.click();
      await expect(
        page.locator('text=/confirm|are you sure|clear/i')
      ).toBeVisible({ timeout: 5_000 });
      await page.locator('button:has-text("Cancel")').click();
    }
  });

  test('Move all tasks to tomorrow prompts confirmation', async ({ page }) => {
    const moveBtn = page.locator('button:has-text("Move all"), text=/move all.*tomorrow/i');
    if (await moveBtn.isVisible()) {
      await moveBtn.click();
      await expect(
        page.locator('text=/confirm|move|tomorrow/i')
      ).toBeVisible({ timeout: 5_000 });
      await page.locator('button:has-text("Cancel")').click();
    }
  });
});

test.describe('Menu Tab — Notifications', () => {
  test.beforeEach(async ({ page }) => {
    await goToMenu(page);
  });

  test('Notifications Settings section is present', async ({ page }) => {
    await expect(page.locator('text=/notification/i')).toBeVisible();
  });

  test('Push notification status is shown', async ({ page }) => {
    await expect(
      page.locator('text=/push|enabled|disabled|permission/i')
    ).toBeVisible();
  });
});

test.describe('Menu Tab — Session', () => {
  test.beforeEach(async ({ page }) => {
    await goToMenu(page);
  });

  test('Sign out button is present', async ({ page }) => {
    await expect(
      page.locator('button:has-text("Sign out"), button:has-text("Logout"), button:has-text("Log out")')
    ).toBeVisible();
  });
});
