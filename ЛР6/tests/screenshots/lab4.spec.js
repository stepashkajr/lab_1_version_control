// tests/screenshots/lab4.spec.js
const { test, expect } = require('@playwright/test');

test('Вигляд головної сторінки ЛР4', async ({ page }) => {
  await page.goto('/lab4/');

  await expect(page).toHaveScreenshot('lab4-page.png', {
    fullPage: true
  });
});

test('Вигляд відкритого модального вікна', async ({ page }) => {
  await page.goto('/lab4/');
  await page.locator('#openModalBtn').click();

  await expect(page.locator('#modalOverlay')).toBeVisible();
  await expect(page.locator('.modal'))
    .toHaveScreenshot('lab4-modal.png');
});