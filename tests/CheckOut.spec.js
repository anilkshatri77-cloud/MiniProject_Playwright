import { test, expect } from '@playwright/test'

test.beforeAll('Functionality Checkout', async ({ browser }) => {

    const page = await browser.newPage();

    await page.goto('https://bstackdemo.com/signin?offers=true');

    await expect(page.locator("//div[@class='flex justify-center pb-12 ']")).toBeVisible();

    await page.getByText('Select Username').click();
    await page.getByText('demouser', { exact: true }).click();

    await page.getByText('Select Password').click();
    await page.getByText('testingisfun99', { exact: true }).click();

    await page.getByRole('button', { name: 'Log In' }).click();
})

//Apple Mobile Shop

test('Checkout', async ({ page }) => {

    await page.goto('https://bstackdemo.com/')
    await page.getByText('Apple').click();
    await page.waitForTimeout(5000);
    await expect(page.locator("//div[@class='shelf-container']")).toBeVisible();
    await page.getByText('Apple').click();

});

//Samsung Mobile 

test ('Checkout Samsung Mobile', async({page}) => {

    await page.goto('https://bstackdemo.com/');
    await page.getByText('Samsung').click();
    await page.waitForTimeout(5000);
    await expect(page.locator("//div[@class='shelf-container']")).toBeVisible();
    await page.getByText('Samsung').click();
});

//Google Mobile

test ('Checkout Google Mobile', async({page}) => {

    await page.goto('https://bstackdemo.com/');
    await page.getByText('Google').click();
    await page.waitForTimeout(5000);
    await expect(page.locator("//div[@class='shelf-container']")).toBeVisible();
    await page.getByText('Google').click();
});

//OnePlus Mobile

test ('Checkout OnePlus Mobile', async({page}) => {

    await page.goto('https://bstackdemo.com/');
    await page.getByText('OnePlus').click();
    await page.waitForTimeout(5000);
    await expect(page.locator("//div[@class='shelf-container']")).toBeVisible();
    await page.getByText('OnePlus').click();
});




