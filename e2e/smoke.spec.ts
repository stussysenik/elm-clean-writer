import { test, expect } from '@playwright/test';

test('open, type, reload, persist', async ({ page }) => {
  await page.goto('/');

  const textarea = page.getByLabel('Document content');
  await textarea.fill('Hello from Playwright');
  await expect(page.getByText('3 words')).toBeVisible();
  await expect(page.getByText('21 chars')).toBeVisible();

  // Wait for debounced save
  await page.waitForTimeout(500);

  await page.reload();
  await expect(textarea).toHaveValue('Hello from Playwright');
});

test('theme cycles', async ({ page }) => {
  await page.goto('/');
  const toggle = page.getByTitle('Cycle theme');
  const body = page.locator('.app');

  await toggle.click();
  await expect(body).toHaveCSS('background-color', 'rgb(244, 236, 216)');
});

test('create and switch documents', async ({ page }) => {
  await page.goto('/');
  await page.getByLabel('Document content').fill('Doc A');
  await page.waitForTimeout(500);

  await page.getByRole('button', { name: 'New document' }).click();
  await expect(page.getByLabel('Document content')).toHaveValue('');

  await page.getByText('Untitled').first().click();
  await expect(page.getByLabel('Document content')).toHaveValue('Doc A');
});
