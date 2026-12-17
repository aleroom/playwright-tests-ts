import { chromium, expect } from "@playwright/test";

export default async () => {
    const browser = await chromium.launch({ headless: false });
    const context = await browser.newContext();
    const page = await context.newPage();
    
    
    await page.goto('https://www.saucedemo.com/v1');
    
    
    await page.getByPlaceholder('Username').fill('problem_user');
    await page.getByPlaceholder('Password').fill('secret_sauce');
    await page.getByRole('button', { name: 'Login' }).click();
    
    
    await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html');
    await expect(page.locator('.app_logo')).toBeVisible();


    await context.storageState({ path: 'problem-user-state.json' });
    
    await browser.close();
}