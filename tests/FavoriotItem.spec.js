import{test, expect} from '@playwright/test'

test('Added Faviour Item', async({page}) => {

    await page.goto('https://bstackdemo.com/signin?offers=true');

    await expect(page.locator("//div[@class='flex justify-center pb-12 ']")).toBeVisible();

    await page.getByText('Select Username').click();
    await page.getByText('demouser', { exact: true }).click();

    await page.getByText('Select Password').click();
    await page.getByText('testingisfun99', { exact: true }).click();

    await page.getByRole('button', { name: 'Log In' }).click();

//FavoriotItem CheckList

    await expect(page.locator("(//p)[1]")).toBeVisible();

    await page.getByRole("(//button[@type='button'])[1]").click();
    
    
});