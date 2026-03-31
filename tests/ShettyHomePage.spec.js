import{test, exact, expect}from '@playwright/test'

test('Home Page Validate', async({page}) => { 

    await page.goto('https://rahulshettyacademy.com/AutomationPractice/');
    await page.getByRole('button', {name:'Home'}).click();

    //Validate Home Page
    await expect(page.getByAltText('Rahul Shetty Academy')).toBeVisible();

    await page.screenshot({path:'Rahul-Shetty-Academy.png', fullpage: true,});


})