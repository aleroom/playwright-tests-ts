import { test, expect } from '@playwright/test';

test('Подмена списка фруктов с помощью page.route', async ({ page }) => {
  await page.route('*/**/api/v1/fruits', async (route) => {
    const mockFruits = [
      { name: 'Манго', id: 1 },
      { name: 'Ананас', id: 2 },
      { name: 'Драконий фрукт', id: 3 },
    ];

    await route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify(mockFruits),
    });
  });

  await page.goto('https://demo.playwright.dev/api-mocking/');

  await expect(page.getByText('Манго')).toBeVisible();
  await expect(page.getByText('Ананас')).toBeVisible();
  await expect(page.getByText('Драконий фрукт')).toBeVisible();
});