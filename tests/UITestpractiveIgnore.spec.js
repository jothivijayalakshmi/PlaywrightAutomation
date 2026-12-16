   const {test}= require('@playwright/test');

   test('first test', async({browser,page})=>
{

//browser.newContext();

await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
console.log(await page.title());
await page.locator("input#username").fill("rahulshettyacademy");
await page.locator("input.password").fill("Learning@830$3mK2");
await page.locator("[id='signInBtn']").click();





});