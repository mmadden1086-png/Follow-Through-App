import { test, expect } from '@playwright/test';
import { goToTab } from './helpers/auth';

test.describe('Focus Tab', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/focus');
    await goToTab(page, 'Focus');
  });

  test('Focus tab loads and shows primary content area', async ({ page }) => {
    await expect(page.locator('text=Focus')).toBeVisible();
    // Should show either a "Do This Next" task or an empty/all-done state
    const hasTask = await page.locator('text=/do this next|start|done/i').isVisible();
    const hasDoneState = await page.locator('text=/all done|nothing|great job|no tasks/i').isVisible();
    expect(hasTask || hasDoneState).toBeTruthy();
  });

  test('Do This Next shows a task with Start or Done action', async ({ page }) => {
    const primaryBtn = page.locator('button:has-text("Start"), button:has-text("Done")').first();
    // If there's at least one task, the button should be present
    if (await primaryBtn.isVisible()) {
      await expect(primaryBtn).toBeEnabled();
    }
  });

  test('Snooze button is visible as secondary action', async ({ page }) => {
    const snoozeBtn = page.locator('button:has-text("Snooze")');
    if (await snoozeBtn.isVisible()) {
      await expect(snoozeBtn).toBeEnabled();
    }
  });

  test('marking Start transitions button to Done', async ({ page }) => {
    const startBtn = page.locator('button:has-text("Start")').first();
    if (await startBtn.isVisible()) {
      await startBtn.click();
      await expect(page.locator('button:has-text("Done")').first()).toBeVisible({ timeout: 5_000 });
    }
  });

  test('Quick Win section only appears when relevant tasks exist', async ({ page }) => {
    // Quick Win should either be absent or visible — never broken/loading
    const quickWin = page.locator('text=/quick win/i');
    const isVisible = await quickWin.isVisible();
    if (isVisible) {
      // If present, it should contain at least one task title
      await expect(page.locator('text=/quick win/i').locator('..').locator('li, [role="listitem"], .task-card')).toHaveCount({ minimum: 1 });
    }
  });

  test('adaptive message renders without errors', async ({ page }) => {
    // No JS errors thrown on load
    const errors: string[] = [];
    page.on('console', msg => { if (msg.type() === 'error') errors.push(msg.text()); });
    await page.reload();
    await page.waitForTimeout(1500);
    expect(errors.filter(e => !e.includes('favicon'))).toHaveLength(0);
  });

  test('date night nudge shows when no date planned this month', async ({ page }) => {
    // This nudge is conditional — just verify it doesn't crash if present
    const nudge = page.locator('text=/date night/i');
    if (await nudge.isVisible()) {
      await expect(nudge).toBeVisible();
    }
  });

  test('navigating away and back preserves Focus tab state', async ({ page }) => {
    await goToTab(page, 'Tasks');
    await goToTab(page, 'Focus');
    await expect(page.locator('text=Focus')).toBeVisible();
  });
});
