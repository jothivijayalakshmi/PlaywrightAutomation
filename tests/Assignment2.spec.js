const {test,expect} =  require('@playwright/test')


test.describe('Validation of Custom fixture and Config', ()=>{

    test('login page loads with title, email field and sig in button', async({page})=>{

        await page.goto('/login');
        await expect(page).toHaveTitle(/EventHub/);
        await expect(page.getByPlaceholder('you@email.com')).toBeVisible();
        await expect(page.getByRole('button', {name:'Sign In'})).toBeVisible();
    });

    test('page fixture keeps typed value fresh context keep empty', async({page, browser})=>{
        //step 4 use the built-in page fixture
         await page.goto('/login');
         const email = page.getByPlaceholder('you@email.com');
         await email.fill('beginner@sample.com');
         await expect(email).toHaveValue('beginner@sample.com');

         //step 5  fresh isolated context and page, full URL
         const freshContext = await browser.newContext();
         const freshPage = await freshContext.newPage();
         await freshPage.goto('https://eventhub.rahulshettyacademy.com/login');

         await expect(freshPage.getByText('Sign in to EventHub')).toBeVisible();
        await expect(freshPage.getByPlaceholder('you@email.com')).toHaveValue('');

        // Step 6: close the isolated context
        await freshContext.close();
    });

});