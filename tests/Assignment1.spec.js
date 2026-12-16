const {test,expect} =  require('@playwright/test')

test.describe('Validation of browser launch and login page elements', ()=>{

    const eventTitle = "Testing";
test('Validation of login page elements', async({page})=>
{
   await  page.goto("https://eventhub.rahulshettyacademy.com/login");
   //asserting the page elements
   await expect (page.getByText("Sign in to EventHub")).toBeVisible();
   await expect(page.getByPlaceholder("you@email.com")).toBeVisible();
   await expect(page.locator("[type='submit']")).toBeEnabled();
});

test('Validation of password field and url', async({page}) => 
{
   await page.goto("https://eventhub.rahulshettyacademy.com/login");
   await expect(page.locator("[id='password']")).toBeVisible();
   await expect(page).toHaveURL(/\/login/);
   await expect(page.getByText('Sign in to EventHub')).toBeVisible();
});

});