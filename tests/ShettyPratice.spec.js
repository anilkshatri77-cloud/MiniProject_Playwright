import{test, expect} from '@playwright/test'

test('Dashboard Pratice Test', async({page}) => {

    await page.goto('https://rahulshettyacademy.com/AutomationPractice/');
    //await page.locator("//img[@class='logoClass']");
    await expect(page.locator('.logoClass')).toBeVisible();

    await expect(page.getByText('Practice Page')).toBeVisible();

    //Button's Verify
    await expect(page.getByRole('button',{name:'Home'})).toBeVisible();
    await expect(page.getByRole('button',{name:'Practice'})).toBeVisible();
    await expect(page.getByRole('button',{name:'Login'})).toBeVisible();
    await expect(page.getByRole('button',{name:'Signup'})).toBeVisible();

});