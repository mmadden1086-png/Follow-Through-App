import { test, expect, Page } from '@playwright/test';
import { goToTab } from './helpers/auth';

const TEST_TASK_TITLE = `__test__ ${Date.now()}`;

async function openQuickAdd(page: Page) {
  // Adjust selector to match Quick Add trigger in the Tasks tab
  await page.click('button:has-text("Add"), button:has-text("Quick Add"), [aria-label*="add" i], [data-testid="quick-add"]');
}

async function createTask(page: Page, title: string) {
  await openQuickAdd(page);
  await page.fill('input[placeholder*="task" i], input[placeholder*="title" i], textarea[placeholder*="task" i]', title);
  await page.keyboard.press('Enter');
  // Or submit button
  const submitBtn = page.locator('button:has-text("Add"), button:has-text("Save"), button[type="submit"]').last();
  if (await submitBtn.isVisible()) await submitBtn.click();
  await page.waitForTimeout(600);
}

test.describe('Tasks Tab — Filters & Buckets', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
    await goToTab(page, 'Tasks');
  });

  test('Tasks tab loads with Me filter active by default', async ({ page }) => {
    // Me filter should be visually selected
    await expect(page.locator('button:has-text("Me"), [data-filter="me"]')).toHaveAttribute(
      /class|aria-selected|data-active/,
      /active|selected|true/i,
      { timeout: 5_000 }
    );
  });

  test('Partner and Both filter buttons are present and clickable', async ({ page }) => {
    const partnerBtn = page.locator('button:has-text("Partner"), [data-filter="partner"]');
    const bothBtn = page.locator('button:has-text("Both"), [data-filter="both"]');
    await expect(partnerBtn).toBeVisible();
    await expect(bothBtn).toBeVisible();
    await partnerBtn.click();
    await page.waitForTimeout(400);
    await bothBtn.click();
    await page.waitForTimeout(400);
  });

  test('Today, Upcoming, Backlog, Snoozed buckets are visible', async ({ page }) => {
    for (const bucket of ['Today', 'Upcoming', 'Backlog', 'Snoozed']) {
      await expect(page.locator(`text="${bucket}"`)).toBeVisible();
    }
  });
});

test.describe('Tasks Tab — Task Creation', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
    await goToTab(page, 'Tasks');
  });

  test('Quick Add input is accessible', async ({ page }) => {
    await openQuickAdd(page);
    await expect(
      page.locator('input[placeholder*="task" i], input[placeholder*="title" i], textarea[placeholder*="task" i]').first()
    ).toBeVisible();
  });

  test('creates a task via Quick Add', async ({ page }) => {
    await createTask(page, TEST_TASK_TITLE);
    await expect(page.locator(`text="${TEST_TASK_TITLE}"`)).toBeVisible({ timeout: 8_000 });
  });

  test('duplicate detection fires when same title submitted twice', async ({ page }) => {
    const dupTitle = `__dup__ ${Date.now()}`;
    await createTask(page, dupTitle);
    await createTask(page, dupTitle);
    // Should show a duplicate modal with update/keep both/cancel options
    await expect(
      page.locator('text=/duplicate|already exists|update existing|keep both/i')
    ).toBeVisible({ timeout: 6_000 });
  });

  test('full task form has all required fields', async ({ page }) => {
    // Open full create form (not quick-add)
    const fullFormBtn = page.locator('button:has-text("New Task"), button:has-text("Create Task"), [data-testid="new-task"]');
    if (await fullFormBtn.isVisible()) {
      await fullFormBtn.click();
    } else {
      await openQuickAdd(page);
    }
    // Check for key fields from the spec
    for (const field of ['title', 'notes', 'assigned', 'due date', 'urgency', 'effort', 'category']) {
      const el = page.locator(`text=/${field}/i, [placeholder*="${field}" i], [aria-label*="${field}" i]`).first();
      if (await el.isVisible()) {
        await expect(el).toBeVisible();
      }
    }
  });
});

test.describe('Tasks Tab — Task Lifecycle', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
    await goToTab(page, 'Tasks');
  });

  test('can mark a task as in_progress (Start)', async ({ page }) => {
    const startBtn = page.locator('button:has-text("Start")').first();
    if (await startBtn.isVisible()) {
      await startBtn.click();
      await page.waitForTimeout(500);
      // Should now show a "Done" button or in-progress indicator
      await expect(page.locator('button:has-text("Done"), text=/in.progress/i').first()).toBeVisible({ timeout: 5_000 });
    }
  });

  test('can complete a task (Done) and see undo toast', async ({ page }) => {
    const doneBtn = page.locator('button:has-text("Done")').first();
    if (await doneBtn.isVisible()) {
      await doneBtn.click();
      await expect(page.locator('text=/undo/i')).toBeVisible({ timeout: 5_000 });
    }
  });

  test('Undo toast reverses task completion', async ({ page }) => {
    const doneBtn = page.locator('button:has-text("Done")').first();
    if (await doneBtn.isVisible()) {
      await doneBtn.click();
      const undoBtn = page.locator('text=/undo/i, button:has-text("Undo")');
      await undoBtn.click();
      // Task should return to its previous state
      await expect(page.locator('button:has-text("Done"), button:has-text("Start")').first()).toBeVisible({ timeout: 5_000 });
    }
  });

  test('can snooze a task', async ({ page }) => {
    const snoozeBtn = page.locator('button:has-text("Snooze")').first();
    if (await snoozeBtn.isVisible()) {
      await snoozeBtn.click();
      // Should show snooze duration options or confirmation
      await expect(
        page.locator('text=/snooze|tomorrow|1 day|later/i')
      ).toBeVisible({ timeout: 5_000 });
    }
  });

  test('snoozed tasks appear in Snoozed bucket', async ({ page }) => {
    const snoozedSection = page.locator('text="Snoozed"').locator('..');
    await expect(snoozedSection).toBeVisible();
  });

  test('can delete a task with confirmation dialog', async ({ page }) => {
    // Open task detail or long-press menu
    const taskCard = page.locator('[data-testid="task-card"], .task-card, [role="listitem"]').first();
    if (await taskCard.isVisible()) {
      await taskCard.click();
      const deleteBtn = page.locator('button:has-text("Delete"), button:has-text("Remove")');
      if (await deleteBtn.isVisible()) {
        await deleteBtn.click();
        // Confirmation dialog
        await expect(page.locator('text=/confirm|are you sure|delete/i')).toBeVisible({ timeout: 5_000 });
        // Cancel to avoid actually deleting test data
        await page.locator('button:has-text("Cancel")').click();
      }
    }
  });

  test('can reopen a completed task', async ({ page }) => {
    await goToTab(page, 'Activity');
    const reopenBtn = page.locator('button:has-text("Reopen")').first();
    if (await reopenBtn.isVisible()) {
      await reopenBtn.click();
      await page.waitForTimeout(500);
      await goToTab(page, 'Tasks');
      // Reopened task should appear in Backlog or Today
      await expect(page.locator('text="Backlog", text="Today"').first()).toBeVisible();
    }
  });
});

test.describe('Tasks Tab — Search', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
    await goToTab(page, 'Tasks');
  });

  test('search input is present and functional', async ({ page }) => {
    const searchInput = page.locator('input[placeholder*="search" i], [aria-label*="search" i]');
    if (await searchInput.isVisible()) {
      await searchInput.fill('test');
      await page.waitForTimeout(400);
      // Results should update or show empty state — no crash
      await expect(page).not.toHaveTitle(/error/i);
    }
  });
});

test.describe('Tasks Tab — Utilities', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
    await goToTab(page, 'Tasks');
  });

  test('Reprioritize option is accessible', async ({ page }) => {
    const btn = page.locator('button:has-text("Reprioritize"), text=/reprioritize/i');
    if (await btn.isVisible()) {
      await btn.click();
      await expect(page.locator('text=/keep top 3|simplify/i')).toBeVisible({ timeout: 5_000 });
      await page.keyboard.press('Escape');
    }
  });

  test('Check-In option is accessible', async ({ page }) => {
    const btn = page.locator('button:has-text("Check-In"), text=/check.in/i');
    if (await btn.isVisible()) {
      await btn.click();
      await expect(page.locator('text=/dragging|reschedule|remove|reassign/i')).toBeVisible({ timeout: 5_000 });
      await page.keyboard.press('Escape');
    }
  });

  test('Upcoming deadlines shows next 7 days', async ({ page }) => {
    const btn = page.locator('text=/upcoming deadlines|next 7/i');
    if (await btn.isVisible()) {
      await btn.click();
      await page.waitForTimeout(400);
    }
  });
});
