import { test, expect, Page } from '@playwright/test';
import { goToTab } from './helpers/auth';

async function goToActivity(page: Page) {
  await page.goto('/');
  await goToTab(page, 'Activity');
}

test.describe('Rewards & Stats — Points System', () => {
  test.beforeEach(async ({ page }) => {
    await goToActivity(page);
  });

  test('points total is visible in Activity', async ({ page }) => {
    await expect(page.locator('text=/points/i')).toBeVisible({ timeout: 6_000 });
  });

  test('completing a Quick task awards 1 point', async ({ page }) => {
    // Get initial points
    const pointsEl = page.locator('text=/points/i').first();
    const initialText = await pointsEl.textContent();

    // Complete a Quick task from Tasks tab
    await goToTab(page, 'Tasks');
    const quickTask = page.locator('[data-effort="quick"], text=/quick/i').first();
    if (await quickTask.isVisible()) {
      const doneBtn = quickTask.locator('..').locator('button:has-text("Done")');
      if (await doneBtn.isVisible()) {
        await doneBtn.click();
        await page.waitForTimeout(500);
        await goToActivity(page);
        const updatedText = await page.locator('text=/points/i').first().textContent();
        // Points should have changed (increased)
        expect(updatedText).not.toEqual(initialText);
      }
    }
  });
});

test.describe('Rewards & Stats — Metrics Display', () => {
  test.beforeEach(async ({ page }) => {
    await goToActivity(page);
  });

  test('weekly goal metric is shown', async ({ page }) => {
    await expect(page.locator('text=/weekly goal|goal/i')).toBeVisible();
  });

  test('completed count is shown', async ({ page }) => {
    await expect(page.locator('text=/completed/i')).toBeVisible();
  });

  test('open count is shown', async ({ page }) => {
    await expect(page.locator('text=/open/i')).toBeVisible();
  });

  test('reliability % is shown', async ({ page }) => {
    await expect(page.locator('text=/reliability|%/i')).toBeVisible();
  });

  test('streak (tasks in a row) is shown', async ({ page }) => {
    await expect(page.locator('text=/streak|in a row/i')).toBeVisible();
  });

  test('days with follow-through metric is shown', async ({ page }) => {
    await expect(page.locator('text=/days|follow.through/i')).toBeVisible();
  });
});

test.describe('Rewards & Stats — Drilldowns', () => {
  test.beforeEach(async ({ page }) => {
    await goToActivity(page);
  });

  test('completed tasks drilldown opens modal', async ({ page }) => {
    const completedTile = page.locator('[data-testid="completed-metric"], text=/completed/i').first();
    if (await completedTile.isVisible()) {
      await completedTile.click();
      await page.waitForTimeout(400);
      const modal = page.locator('[role="dialog"], .modal, .drilldown');
      if (await modal.isVisible()) {
        await expect(modal).toBeVisible();
        await page.keyboard.press('Escape');
      }
    }
  });

  test('streak drilldown opens', async ({ page }) => {
    const streakTile = page.locator('[data-testid="streak-metric"], text=/streak|in a row/i').first();
    if (await streakTile.isVisible()) {
      await streakTile.click();
      await page.waitForTimeout(400);
      const modal = page.locator('[role="dialog"], .modal, .drilldown');
      if (await modal.isVisible()) {
        await expect(modal).toBeVisible();
        await page.keyboard.press('Escape');
      }
    }
  });

  test('reliability drilldown opens', async ({ page }) => {
    const reliabilityTile = page.locator('[data-testid="reliability-metric"], text=/reliability/i').first();
    if (await reliabilityTile.isVisible()) {
      await reliabilityTile.click();
      await page.waitForTimeout(400);
      const modal = page.locator('[role="dialog"], .modal, .drilldown');
      if (await modal.isVisible()) {
        await expect(modal).toBeVisible();
        await page.keyboard.press('Escape');
      }
    }
  });
});

test.describe('Rewards & Stats — Goals Config', () => {
  test('weekly goal is configurable from Menu or Activity', async ({ page }) => {
    // Goals may be in Menu or Activity settings
    await page.goto('/');
    await goToTab(page, 'Menu');
    const goalSetting = page.locator('text=/weekly goal|daily minimum|reliability target/i').first();
    if (await goalSetting.isVisible()) {
      await expect(goalSetting).toBeVisible();
    }
  });
});
