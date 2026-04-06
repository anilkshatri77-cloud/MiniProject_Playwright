import { test, expect } from '@playwright/test';

test('New window page', async ({ page }) => {

    await page.goto('https://rahulshettyacademy.com/AutomationPractice/');

    await expect(page.getByText('Switch Window Example')).toBeVisible();
    await expect(page.getByRole('button', { name: 'Open Window' })).toBeVisible();

    const page1Promise = page.waitForEvent('popup');
    await page.getByRole('button', { name: 'Open Window' }).click();
    const page1 = await page1Promise;
    
    await page1.goto('https://www.dot-consulting.org/articles/foundations-of-modern-higher-education.html?psystem=PW&domain=www.qaclickacademy.com&oref=http%3A%2F%2Fwww.qaclickacademy.com%2F&trafficTarget=reseller');
    await expect(page1.getByRole('heading', { name: 'Foundations of Modern Higher' })).toBeVisible();



});