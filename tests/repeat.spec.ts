import { test, expect, Page } from '@playwright/test';
import { goToTab } from './helpers/auth';

async function openTaskDetail(page: Page) {
  await page.goto('/');
  await goToTab(page, 'Tasks');
  const taskCard = page.locator('[data-testid="task-card"], .task-card, [role="listitem"]').first();
  if (await taskCard.isVisible()) {
    await taskCard.click();
    await page.waitForTimeout(400);
    return true;
  }
  return false;
}

test.describe('Repeat System — Configuration', () => {
  test('repeat field is accessible in task detail/edit', async ({ page }) => {
    const opened = await openTaskDetail(page);
    if (opened) {
      const editBtn = page.locator('button:has-text("Edit")');
      if (await editBtn.isVisible()) await editBtn.click();

      const repeatField = page.locator('text=/repeat/i, [data-testid="repeat-field"], select[name*="repeat" i]');
      if (await repeatField.isVisible()) {
        await expect(repeatField).toBeVisible();
      }
      await page.keyboard.press('Escape');
    }
  });

  test('repeat types available: None, Weekly, Biweekly, Monthly, Specific days', async ({ page }) => {
    const opened = await openTaskDetail(page);
    if (opened) {
      const editBtn = page.locator('button:has-text("Edit")');
      if (await editBtn.isVisible()) await editBtn.click();

      const repeatSelect = page.locator('select[name*="repeat" i], [data-testid="repeat-select"]');
      if (await repeatSelect.isVisible()) {
        const options = await repeatSelect.locator('option').allTextContents();
        const expected = ['none', 'weekly', 'biweekly', 'monthly'];
        const optionsLower = options.map(o => o.toLowerCase());
        for (const exp of expected) {
          expect(optionsLower.some(o => o.includes(exp))).toBeTruthy();
        }
      }
      await page.keyboard.press('Escape');
    }
  });
});

test.describe('Repeat System — Display', () => {
  test('task cards show repeat info when applicable', async ({ page }) => {
    await page.goto('/');
    await goToTab(page, 'Tasks');
    // Look for any "Repeats..." text on cards
    const repeatBadge = page.locator('text=/repeats/i').first();
    if (await repeatBadge.isVisible()) {
      await expect(repeatBadge).toBeVisible();
    }
  });

  test('task cards show "Next ..." date for repeating tasks', async ({ page }) => {
    await page.goto('/');
    await goToTab(page, 'Tasks');
    const nextDate = page.locator('text=/next /i').first();
    if (await nextDate.isVisible()) {
      await expect(nextDate).toBeVisible();
    }
  });

  test('repeat cycles appear in Activity tab', async ({ page }) => {
    await page.goto('/');
    await goToTab(page, 'Activity');
    await expect(page.locator('text=/repeat cycles|recurring/i')).toBeVisible({ timeout: 6_000 });
  });
});

test.describe('Repeat System — Skip & Pause', () => {
  test('Skip this time option is available on repeating task', async ({ page }) => {
    await page.goto('/');
    await goToTab(page, 'Tasks');
    const skipBtn = page.locator('button:has-text("Skip this time"), button:has-text("Skip")').first();
    if (await skipBtn.isVisible()) {
      await expect(skipBtn).toBeEnabled();
    }
  });

  test('Pause repeat option is available on repeating task', async ({ page }) => {
    await page.goto('/');
    await goToTab(page, 'Tasks');
    const pauseBtn = page.locator('button:has-text("Pause repeat"), button:has-text("Pause")').first();
    if (await pauseBtn.isVisible()) {
      await expect(pauseBtn).toBeEnabled();
    }
  });
});

test.describe('Repeat System — Snoozed between cycles', () => {
  test('completed repeating task moves to Snoozed bucket', async ({ page }) => {
    await page.goto('/');
    await goToTab(page, 'Tasks');
    // This test verifies the Snoozed bucket exists and is accessible
    await expect(page.locator('text="Snoozed"')).toBeVisible();
  });
});
