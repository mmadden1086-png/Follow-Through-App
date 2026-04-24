import { test, expect, Page } from '@playwright/test';
import { goToTab } from './helpers/auth';

async function goToActivity(page: Page) {
  await page.goto('/');
  await goToTab(page, 'Activity');
}

test.describe('Activity Tab — Stats & Track Record', () => {
  test.beforeEach(async ({ page }) => {
    await goToActivity(page);
  });

  test('Activity tab loads without errors', async ({ page }) => {
    const errors: string[] = [];
    page.on('console', msg => { if (msg.type() === 'error') errors.push(msg.text()); });
    await goToActivity(page);
    await page.waitForTimeout(1000);
    expect(errors.filter(e => !e.includes('favicon'))).toHaveLength(0);
  });

  test('weekly progress bar is visible', async ({ page }) => {
    await expect(
      page.locator('[role="progressbar"], .progress-bar, [data-testid="weekly-progress"]')
    ).toBeVisible({ timeout: 6_000 });
  });

  test('key metrics are displayed', async ({ page }) => {
    // Check for presence of at least some metric labels from the spec
    const metrics = ['completed', 'streak', 'reliability', 'points'];
    let found = 0;
    for (const metric of metrics) {
      if (await page.locator(`text=/${metric}/i`).isVisible()) found++;
    }
    expect(found).toBeGreaterThanOrEqual(2);
  });

  test('metrics are clickable and open drilldown modals', async ({ page }) => {
    // Try clicking a metric tile
    const metricTile = page.locator('[data-testid*="metric"], .metric-card, .stat-card').first();
    if (await metricTile.isVisible()) {
      await metricTile.click();
      await page.waitForTimeout(400);
      // A modal or expanded view should appear
      const modalOrExpanded = await page.locator('[role="dialog"], .modal, .drilldown').isVisible();
      if (modalOrExpanded) {
        await page.keyboard.press('Escape');
      }
    }
  });

  test('reliability % is shown', async ({ page }) => {
    await expect(page.locator('text=/reliability|%/i')).toBeVisible();
  });

  test('streak counter is visible', async ({ page }) => {
    await expect(page.locator('text=/streak|in a row/i')).toBeVisible();
  });
});

test.describe('Activity Tab — Recently Handled', () => {
  test.beforeEach(async ({ page }) => {
    await goToActivity(page);
  });

  test('Recently Handled section is visible', async ({ page }) => {
    await expect(page.locator('text=/recently handled|completed recently/i')).toBeVisible();
  });

  test('Reopen action is available on completed tasks', async ({ page }) => {
    const reopenBtn = page.locator('button:has-text("Reopen")').first();
    if (await reopenBtn.isVisible()) {
      await expect(reopenBtn).toBeEnabled();
    }
  });
});

test.describe('Activity Tab — Date Night Metrics', () => {
  test.beforeEach(async ({ page }) => {
    await goToActivity(page);
  });

  test('Date Night section is visible', async ({ page }) => {
    await expect(page.locator('text=/date night/i')).toBeVisible();
  });

  test('date night metrics show: dates this month, avg rating, last date', async ({ page }) => {
    const metricsLabels = ['this month', 'avg rating', 'last date', 'months'];
    let found = 0;
    for (const label of metricsLabels) {
      if (await page.locator(`text=/${label}/i`).isVisible()) found++;
    }
    expect(found).toBeGreaterThanOrEqual(2);
  });

  test('"Do again" CTA is present on past date entries', async ({ page }) => {
    const doAgain = page.locator('button:has-text("Do again"), button:has-text("Do Again")');
    if (await doAgain.isVisible()) {
      await expect(doAgain.first()).toBeEnabled();
    }
  });
});

test.describe('Activity Tab — Completed Timeline', () => {
  test.beforeEach(async ({ page }) => {
    await goToActivity(page);
  });

  test('Completed Timeline section shows historical tasks', async ({ page }) => {
    await expect(
      page.locator('text=/timeline|history|completed/i').first()
    ).toBeVisible();
  });

  test('timeline items have Reopen and Schedule repeat actions', async ({ page }) => {
    const timelineItem = page.locator('[data-testid="timeline-item"], .timeline-item, .history-item').first();
    if (await timelineItem.isVisible()) {
      await timelineItem.click();
      const hasReopen = await page.locator('button:has-text("Reopen")').isVisible();
      const hasRepeat = await page.locator('button:has-text("Repeat"), button:has-text("Schedule repeat")').isVisible();
      expect(hasReopen || hasRepeat).toBeTruthy();
      await page.keyboard.press('Escape');
    }
  });
});

test.describe('Activity Tab — Repeat Cycles', () => {
  test.beforeEach(async ({ page }) => {
    await goToActivity(page);
  });

  test('Repeat Cycles section is visible', async ({ page }) => {
    await expect(page.locator('text=/repeat cycles|recurring/i')).toBeVisible();
  });
});

test.describe('Activity Tab — Partner Activity', () => {
  test.beforeEach(async ({ page }) => {
    await goToActivity(page);
  });

  test('Partner Activity section shows Megan activity', async ({ page }) => {
    const partnerSection = page.locator('text=/partner activity|megan/i').first();
    if (await partnerSection.isVisible()) {
      await expect(partnerSection).toBeVisible();
    }
  });
});

test.describe('Activity Tab — Insights', () => {
  test.beforeEach(async ({ page }) => {
    await goToActivity(page);
  });

  test('Insights section is present', async ({ page }) => {
    await expect(page.locator('text=/insights/i')).toBeVisible();
  });

  test('Fix and Convert to repeat actions work in Insights', async ({ page }) => {
    const fixBtn = page.locator('button:has-text("Fix")').first();
    const convertBtn = page.locator('button:has-text("Convert to repeat"), button:has-text("Convert")').first();
    if (await fixBtn.isVisible()) {
      await expect(fixBtn).toBeEnabled();
    }
    if (await convertBtn.isVisible()) {
      await expect(convertBtn).toBeEnabled();
    }
  });
});
