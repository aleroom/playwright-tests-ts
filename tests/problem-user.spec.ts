import { test, expect } from '@playwright/test';

test.skip('Временно отключённый тест', async ({ page }) => {
  await page.goto('/inventory.html');
});

test('Проверка пустой корзины у problem_user', { tag: '@problem' }, async ({ page }) => {
  await page.goto('/inventory.html');
  await expect(page.locator('.shopping_cart_badge')).toHaveCount(0);
});


const pages = ['/inventory.html', '/cart.html', '/logout.html'];

for (const url of pages) {
  test(`Переход на страницу ${url} и проверка логотипа`, async ({ page }) => {
    const targetUrl = url === '/logout.html' ? '/v1/logout.html' : url;
    await page.goto(targetUrl);

    await expect(page.locator('.app_logo, .login_logo')).toBeVisible();
  });
}