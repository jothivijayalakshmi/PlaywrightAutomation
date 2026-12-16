const {test} = require('@playwright/test')

test("register test", async({browser,page})=>
{
    await page.goto("https://rahulshettyacademy.com/client/#/auth/login");
    await page.locator("div [class*='footer-text']").click();
    await page.locator("[id='firstName']").fill("Jothi");
    await page.locator("[type='lastName']").fill("Viji");
    await page.locator("input#userEmail").fill("jothvijayalakshmi159@gmail.com");
    await page.locator("input#userMobile").fill("1234567890");
    await page.locator("[formcontrolname='occupation']").click();
    await page.locator('[formcontrolname="occupation"]')
          .selectOption({ value: '1: Doctor' });
    //await page.selectOption('#dropdownId', {value:'1: Doctor'});
   // await page.locator("select  [value*='Doctor']").click();
    await page.locator("input[value='Female']").click();
    await page.locator("input[formcontrolname='userPassword']").fill("Lakshara@123");
    await page.locator("input[formcontrolname='confirmPassword']").fill("Lakshara@123");
    await page.locator("input[type='checkbox']").click();
    await page.locator("input[value='Register']").click();
    
    console.log(await page.locator("div h1[class='headcolor']").textContent());
    await page.locator("button[class='btn btn-primary']").click();

    await page.locator("input#userEmail").fill("JothiViji");
    await page.locator("input#userPassword").fill("Lakshara@123");
    await page.locator("input#login").click();

}); 

test("login test", async({browser,page})=>
{
    await page.goto("https://rahulshettyacademy.com/client/#/auth/login");
    await page.locator("input#userEmail").fill("JothiViji");
    await page.locator("input#userPassword").fill("Lakshara@123");
    await page.locator("input#login").click();

}); 