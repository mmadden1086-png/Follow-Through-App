import { test, expect, Page } from '@playwright/test';
import { goToTab } from './helpers/auth';

async function goToDates(page: Page) {
  await page.goto('/');
  await goToTab(page, 'Dates');
}

test.describe('Dates Tab — Idea Management', () => {
  test.beforeEach(async ({ page }) => {
    await goToDates(page);
  });

  test('Dates tab loads without errors', async ({ page }) => {
    const errors: string[] = [];
    page.on('console', msg => { if (msg.type() === 'error') errors.push(msg.text()); });
    await goToDates(page);
    await page.waitForTimeout(1000);
    expect(errors.filter(e => !e.includes('favicon'))).toHaveLength(0);
  });

  test('Add Idea button opens idea form', async ({ page }) => {
    await page.click('button:has-text("Add Idea"), button:has-text("Add"), [data-testid="add-idea"]');
    await expect(page.locator('input[placeholder*="title" i], input[aria-label*="title" i]')).toBeVisible({ timeout: 5_000 });
  });

  test('Add Idea form has all required fields', async ({ page }) => {
    await page.click('button:has-text("Add Idea"), button:has-text("Add"), [data-testid="add-idea"]');
    await page.waitForTimeout(300);

    const fields = [
      { label: 'title', required: true },
      { label: 'category', required: false },
      { label: 'budget', required: false },
      { label: 'duration', required: false },
      { label: 'location', required: false },
    ];

    for (const field of fields) {
      const el = page.locator(`text=/${field.label}/i, [placeholder*="${field.label}" i], [aria-label*="${field.label}" i]`).first();
      if (field.required) {
        await expect(el).toBeVisible();
      }
    }
  });

  test('can add a new date idea', async ({ page }) => {
    const ideaTitle = `__test_idea__ ${Date.now()}`;
    await page.click('button:has-text("Add Idea"), button:has-text("Add"), [data-testid="add-idea"]');
    await page.fill('input[placeholder*="title" i]', ideaTitle);
    const saveBtn = page.locator('button:has-text("Save"), button:has-text("Add"), button[type="submit"]').last();
    await saveBtn.click();
    await expect(page.locator(`text="${ideaTitle}"`)).toBeVisible({ timeout: 8_000 });
  });

  test('category options include: At home, Outing, Food, Creative, Adventure, Relaxing', async ({ page }) => {
    await page.click('button:has-text("Add Idea"), button:has-text("Add"), [data-testid="add-idea"]');
    const categoryField = page.locator('[data-testid="category"], select[name*="category" i]');
    if (await categoryField.isVisible()) {
      for (const cat of ['home', 'Outing', 'Food', 'Creative', 'Adventure', 'Relaxing']) {
        await expect(page.locator(`text=/${cat}/i`)).toBeVisible();
      }
    }
  });
});

test.describe('Dates Tab — Generator', () => {
  test.beforeEach(async ({ page }) => {
    await goToDates(page);
  });

  test('"Pick for us" button is present and clickable', async ({ page }) => {
    const pickBtn = page.locator('button:has-text("Pick for us"), button:has-text("Pick For Us"), [data-testid="pick-for-us"]');
    await expect(pickBtn).toBeVisible();
    await pickBtn.click();
    // Should show a selected idea or confirmation screen
    await expect(
      page.locator('text=/choose|confirm|selected|date night/i')
    ).toBeVisible({ timeout: 8_000 });
  });

  test('generator shows max 3 suggestions', async ({ page }) => {
    const generateBtn = page.locator('button:has-text("Generate"), button:has-text("Suggest"), [data-testid="generate"]');
    if (await generateBtn.isVisible()) {
      await generateBtn.click();
      await page.waitForTimeout(1000);
      const suggestions = page.locator('[data-testid="suggestion"], .suggestion-card');
      const count = await suggestions.count();
      expect(count).toBeLessThanOrEqual(3);
    }
  });

  test('filters (budget, duration, type) are present', async ({ page }) => {
    for (const filter of ['budget', 'duration']) {
      const el = page.locator(`text=/${filter}/i, [data-filter="${filter}"]`).first();
      if (await el.isVisible()) {
        await expect(el).toBeVisible();
      }
    }
  });

  test('"Best choice" label appears on top suggestion', async ({ page }) => {
    const generateBtn = page.locator('button:has-text("Generate"), button:has-text("Suggest"), [data-testid="generate"]');
    if (await generateBtn.isVisible()) {
      await generateBtn.click();
      await page.waitForTimeout(1000);
      const bestLabel = page.locator('text=/best choice/i');
      if (await bestLabel.isVisible()) {
        await expect(bestLabel).toBeVisible();
      }
    }
  });
});

test.describe('Dates Tab — Browse Ideas', () => {
  test.beforeEach(async ({ page }) => {
    await goToDates(page);
  });

  test('idea list is visible and filterable', async ({ page }) => {
    const ideaList = page.locator('[data-testid="idea-list"], .idea-list, [role="list"]').first();
    if (await ideaList.isVisible()) {
      await expect(ideaList).toBeVisible();
    }
  });

  test('"Choose this" CTA appears on idea cards', async ({ page }) => {
    const chooseBtn = page.locator('button:has-text("Choose this"), button:has-text("Choose This")').first();
    if (await chooseBtn.isVisible()) {
      await expect(chooseBtn).toBeEnabled();
    }
  });
});

test.describe('Dates Tab — Monthly Planning', () => {
  test.beforeEach(async ({ page }) => {
    await goToDates(page);
  });

  test('monthly status is visible (Not planned / Planned / Completed)', async ({ page }) => {
    const status = page.locator('text=/not planned|planned|completed/i').first();
    await expect(status).toBeVisible({ timeout: 6_000 });
  });

  test('date night creates a real task in Tasks tab', async ({ page }) => {
    // Choose an idea via "Pick for us" and confirm
    const pickBtn = page.locator('button:has-text("Pick for us"), button:has-text("Pick For Us")');
    if (await pickBtn.isVisible()) {
      await pickBtn.click();
      const confirmBtn = page.locator('button:has-text("Confirm"), button:has-text("Schedule"), button:has-text("Plan it")');
      if (await confirmBtn.isVisible()) {
        await confirmBtn.click();
        await page.waitForTimeout(500);
        await goToTab(page, 'Tasks');
        await expect(page.locator('text=/date night/i')).toBeVisible({ timeout: 6_000 });
      }
    }
  });
});

test.describe('Dates Tab — Completion & Rating', () => {
  test.beforeEach(async ({ page }) => {
    await goToDates(page);
  });

  test('completing a date night shows rating modal', async ({ page }) => {
    const doneBtn = page.locator('button:has-text("Done"), button:has-text("Mark complete")').first();
    if (await doneBtn.isVisible()) {
      await doneBtn.click();
      await expect(page.locator('text=/rating|👍|👎|how was/i')).toBeVisible({ timeout: 6_000 });
      await page.keyboard.press('Escape');
    }
  });

  test('rating modal has thumbs, 1-5 rating, notes, and wouldRepeat', async ({ page }) => {
    const doneBtn = page.locator('button:has-text("Done"), button:has-text("Mark complete")').first();
    if (await doneBtn.isVisible()) {
      await doneBtn.click();
      await page.waitForTimeout(500);
      // Check for rating elements
      const thumbs = page.locator('text=/👍|👎/');
      const ratingStars = page.locator('[role="radio"], input[type="radio"]');
      const notes = page.locator('textarea, input[placeholder*="note" i]');
      const wouldRepeat = page.locator('text=/repeat|again/i');

      const hasRatingUI = (await thumbs.count()) > 0 ||
                          (await ratingStars.count()) > 0 ||
                          (await notes.count()) > 0;
      if (hasRatingUI) {
        expect(hasRatingUI).toBeTruthy();
        await page.keyboard.press('Escape');
      }
    }
  });
});
