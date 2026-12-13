import { test, expect } from '@playwright/test';

test('Opening a new window', async ({ page }) => {
  await page.goto('https://the-internet.herokuapp.com/windows');

  const newPage = page.waitForEvent('popup');
  await page.getByRole('link', { name: 'Click Here' }).click();

  await expect(await newPage).toHaveURL('https://the-internet.herokuapp.com/windows/new')
});


test('Hovers', async ({ page }) => {
    await page.goto('https://the-internet.herokuapp.com/hovers');

    const firstFigure = page.locator('.figure').first();
    await firstFigure.hover();

    const profileLink = firstFigure.getByRole('link', { name: 'View profile' });
    await expect(profileLink).toBeVisible();
    await profileLink.click();

    await expect(page).toHaveURL('https://the-internet.herokuapp.com/users/1');
  });


  test('Key Presses', async ({ page }) => {
    await page.goto('https://the-internet.herokuapp.com/key_presses');
    await page.keyboard.press('Control');
    await expect(page.locator('#result')).toHaveText('You entered: CONTROL');
  });


  test('Drag and Drop', async ({ page }) => {
    await page.goto('https://the-internet.herokuapp.com/drag_and_drop');

    const columnA = page.locator('#column-a');
    const columnB = page.locator('#column-b');
    await columnA.dragTo(columnB);
  });

  test('File Uploader', async ({ page }) => {
  await page.goto('https://the-internet.herokuapp.com/upload');

  await page.locator('#file-upload').setInputFiles('resources/image-79322-800.jpg');
  await page.locator('#file-submit').click();

  await expect(page.locator('#uploaded-files')).toHaveText('image-79322-800.jpg');
  });
  

  test('JavaScript Alerts (Confirm)', async ({ page }) => {
   await page.goto('https://the-internet.herokuapp.com/javascript_alerts');

  const dialogPromise = page.waitForEvent('dialog');
  page.getByRole('button', { name: 'Click for JS Confirm' }).click();

  const dialog = await dialogPromise;
  await dialog.accept();

  await expect(page.locator('#result')).toHaveText('You clicked: Ok');
});