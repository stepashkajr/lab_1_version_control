// tests/e2e/lab4.test.js
const { test, expect } = require('@playwright/test');

test.beforeEach(async ({ page }) => {
  await page.goto('/lab4/');
});

test('Зображення перемикається між чатом і дзвінком', async ({ page }) => {
  const image = page.locator('#appImage');

  await expect(image).toHaveAttribute('src', 'images/chat.png');
  await image.click();
  await expect(image).toHaveAttribute('src', 'images/telephone.png');
  await expect(image).toHaveAttribute('alt', 'Іконка дзвінка');

  await image.click();
  await expect(image).toHaveAttribute('src', 'images/chat.png');
  await expect(image).toHaveAttribute('alt', 'Іконка чату');
});

test('Кнопка входу змінює текст і лічильник', async ({ page }) => {
  const button = page.locator('#appButton');

  await button.click();
  await expect(button).toHaveText('Вийти');
  await expect(page.locator('#clickCount'))
    .toHaveText('Кількість натискань: 1');

  await button.click();
  await expect(button).toHaveText('Увійти');
  await expect(page.locator('#clickCount'))
    .toHaveText('Кількість натискань: 2');
});

test('Ім’я зберігається після перезавантаження', async ({ page }) => {
  await page.locator('#openModalBtn').click();
  await expect(page.locator('#modalOverlay')).toBeVisible();

  await page.locator('#userNameInput').fill('Сергій');
  await page.locator('#saveNameBtn').click();

  await expect(page.locator('#modalOverlay')).toBeHidden();
  await expect(page.locator('#greetingResult'))
    .toHaveText('Привіт, Сергій!');

  await page.reload();

  await expect(page.locator('#greetingResult'))
    .toHaveText('Привіт, Сергій!');
  await expect(page.locator('#userNameInput')).toHaveValue('Сергій');
});

test('Порожнє ім’я не зберігається', async ({ page }) => {
  await page.locator('#openModalBtn').click();
  await page.locator('#userNameInput').fill('   ');
  await page.locator('#saveNameBtn').click();

  await expect(page.locator('#greetingResult'))
    .toHaveText("Будь ласка, введіть ім'я.");
  await expect(page.locator('#modalOverlay')).toBeVisible();

  const savedName = await page.evaluate(
    () => localStorage.getItem('lab4UserName')
  );
  expect(savedName).toBeNull();
});

test('Кольори фону змінюються циклічно', async ({ page }) => {
  const button = page.locator('#themeButton');

  await button.click();
  await expect(page.locator('body'))
    .toHaveCSS('background-color', 'rgb(64, 224, 208)');

  await button.click();
  await expect(page.locator('body'))
    .toHaveCSS('background-color', 'rgb(255, 255, 255)');

  await button.click();
  await expect(page.locator('body'))
    .toHaveCSS('background-color', 'rgb(37, 99, 235)');

  await button.click();
  await expect(page.locator('body'))
    .toHaveCSS('background-color', 'rgb(64, 224, 208)');
});