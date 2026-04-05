import {test, expect} from '@playwright/test'

test ('Check Box Test', async({page}) => {

    await page.goto('https://rahulshettyacademy.com/AutomationPractice/');

    await expect(page.getByText('Checkbox Example')).toBeVisible();
     
    await page.locator('#checkBoxOption1').check();
    
    await page.locator('#checkBoxOption2').check();

    await page.locator('#checkBoxOption1').uncheck();
    await page.locator('#checkBoxOption2').uncheck();

    await page.waitForTimeout(5000);


});