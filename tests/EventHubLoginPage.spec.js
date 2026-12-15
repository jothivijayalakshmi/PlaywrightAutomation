const {test,expect} =  require('@playwright/test')

test.describe('Validation of Event creation', ()=>{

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

test.beforeEach('Validation of Event Hub app login successfully',  async({page})=>
   {
   // login the application with user name and password and verifying the logged in page
   //Step 1 — Login
    await page.goto("https://eventhub.rahulshettyacademy.com/login");
   const userName = "jothi@gmail.com";
    await page.getByPlaceholder("you@email.com").fill(userName);
    await page.locator("[id='password']").fill("Lakshara@123");
    await page.locator("#login-btn").click();
    await expect(page.locator('#user-email-display')).toHaveText(userName);
    await expect(page.getByRole('link', { name: 'Browse Events →' })).toContainText('Browse Events');
    await expect(page.getByRole('link', { name: 'Browse Events →' })).toBeVisible();
}); 

test('Validation of creating new Event successfully', async({page}) =>
   {
   //Step 2 — Create a new event
   await page.getByText("Admin").click();
   await page.locator("[href='/admin/events']").nth(0).click();
   await expect(page.locator("[class='mx-1']")).toContainText("event");

  
   await page.locator("[data-testid='event-title-input']").fill(eventTitle);
   await page.getByPlaceholder("Describe the event…").fill("Testing the event creation");
   await page.locator("#category").selectOption("Conference");
   await page.locator("input[id='city']").fill("Chennai");
   await page.getByPlaceholder("Venue name & address").fill("Chennai");

   const now = new Date(Date.now() + 24 * 60 * 60 * 1000);
   const currentDateTime = new Date(now.getTime() - now.getTimezoneOffset()* 60000)
   .toISOString().slice(0,16);
   await page.getByLabel('Event Date & Time').fill(currentDateTime);
    await page.locator("[id*='price']").fill("15");
    await page.locator("input[type='number']").nth(1).fill("2");
    await page.locator("button[type='submit']").click();
    await expect(page.getByText('Event created!')).toBeVisible();
});
test('Validation of Event card and capture before booking seat number', async({page})=>{
 // Step 3 —Find the event card and capture seats
    await page.locator("[id='nav-events']").click();
    const eventCards = page.getByTestId('event-card');
    await expect(eventCards.first()).toBeVisible();
    await expect(page.locator("[data-testid='event-card']").nth(0)).toBeVisible();
    const allCard = await page.locator("[data-testid='event-card']");
    const mycard = await allCard.filter({hasText: eventTitle });
    await expect(mycard.nth(0)).toBeVisible();

    //step4 : start booking
    console.log('title: ' + await mycard.nth(0).textContent());
   const seatNum = await mycard.nth(0).getByText(/seats?/i).textContent();
   const seatBefore = parseInt(seatNum.match(/\d+/)[0], 10);
   console.log('seat before booking: '+ seatBefore);

   //Step5: Fill the form
   await mycard.nth(0).locator("#book-now-btn").click();
   await expect(page.locator("#ticket-count")).toHaveText('1');
   await page.locator("[name='customerName']").fill("Jothi");
   await page.locator("[name='customerEmail']").fill("jothi@gmail.com");
   await page.locator("[name='phone']").fill("4678228374");

   //Step6: verifying booking confimation
   await page.locator(".confirm-booking-btn").click();
   const booking = await page.locator(".booking-ref").first();

   //step7: verifying booking details
   await expect(booking).toBeVisible();
   const Id = await booking.textContent();
   console.log('booking Id' + Id);
   await page.locator("[type='button']").nth(0).click();
   await expect(page).toHaveURL(/\/booking/);
   await expect(page.locator("#booking-card").nth(0)).toBeVisible({timeout:10000});
   await expect(page.locator(".booking-ref").nth(0)).toHaveText(Id);

   //Step 8: verifying the Event seat number after booked
   await page.locator("#nav-events").click();
   await expect( page.getByTestId('event-card').nth(0)).toBeVisible();
    await expect(page.locator("[data-testid='event-card']").nth(0)).toBeVisible();
     const afterallCard = await page.locator("[data-testid='event-card']");
     const aftercard = await afterallCard.filter({hasText: eventTitle });
    await expect(aftercard.nth(0)).toBeVisible({timeout:5000});
    const afterseatNum = await aftercard.nth(0).getByText(/seats?/i).textContent();
   const seatAfter = parseInt(afterseatNum.match(/\d+/)[0], 10);
   console.log('seat before booking: '+ seatAfter);
   expect(seatAfter).toBe(seatBefore - 1)

});   


});