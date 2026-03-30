import { test, expect } from '@playwright/test'

test.beforeAll('Login Page', async ({ browser }) => {

    const page = await browser.newPage();

    await page.goto('https://bstackdemo.com/signin?offers=true');

    await expect(page.locator("//div[@class='flex justify-center pb-12 ']")).toBeVisible();

    await page.getByText('Select Username').click();
    await page.getByText('demouser', { exact: true }).click();

    await page.getByText('Select Password').click();
    await page.getByText('testingisfun99', { exact: true }).click();

    await page.getByRole('button', { name: 'Log In' }).click();

});

test('BrowserStac Dashboard Page', async ({ page }) => {

    await page.goto('https://bstackdemo.com/');

    await page.getByAltText('Logo');

    await page.locator("#signin").click();
    await page.waitForTimeout(5000);
});