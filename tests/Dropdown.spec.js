import {test, expect} from '@playwright/test'

test ('Dropdown Test', async({page}) => {

    await page.goto('https://rahulshettyacademy.com/AutomationPractice/');
    await expect(page.locator('#dropdown-class-example')).toBeVisible();
    await page.locator('#dropdown-class-example').selectOption('option3');


    // Input Select Dropdown.

    await expect(page.getByText('Suggession Class Example')).toBeVisible();


    const Option = await page.getByPlaceholder('Type to Select Countries').fill('Ind');
    await page.locator('#ui-id-1').click();

    await page.waitForTimeout(5000);

});