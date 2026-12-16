const { test, expect } = require('@playwright/test');

test.describe('validation of Event card', () => {

    test.beforeEach('Validation of Event Hub app login successfully', async ({ page }) => {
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

    test('Validation of Event page locators and text verification', async ({ page }) => {

        const search = await page.getByPlaceholder("Search events, venues…");
        const category = page.locator("div[class*='flex flex-col'] select").nth(0);
        const city = page.locator("div[class*='flex flex-col'] select").nth(1);
        const EventCard = page.locator("#event-card")

        //step 1 - open Events
        await page.getByRole('link', { name: 'Browse Events →' }).click();
        //step 2 - Confirm the Event heading
        await expect(page.locator("[class='mb-8'] h1")).toHaveText('Upcoming Events');
        //sep 3 - Field values selection
        await search.fill('World');
        await category.selectOption('Conference');
        await city.selectOption('Hyderabad');
        //step 4 - Verifying the title
        await expect(EventCard.nth(0)).toBeVisible();
        await expect(page.getByRole('link', { name: 'World Tech Summit' })).toBeVisible();
        //step 5 , 6-Storying title, price and seat number and verifying it
        const title = await page.getByRole('link', { name: 'World Tech Summit' }).textContent();
        expect(title, 'World Tech Summit');
        console.log('title: ' + title);
        const price = await page.locator("#event-card p").textContent();
        expect(price).toContain('$');
        console.log('price: ' + price);
        const seatNumber = await page.locator("div[class*='flex items-center'] span[class*='text-xs']")
            .nth(1).textContent();
        const seatnum = parseInt(seatNumber.split(" ")[0], 10);
        console.log('seatNumber: ' + seatnum);
        //const seatsBefore = parseInt(seatNumber!.match(/\d+/)![0], 10);
        expect(seatnum).toBeGreaterThan(0);

        // step7 - opening book now
        await EventCard.locator("#book-now-btn").click();
        //step8  -verifying url and title, price
        await expect(page).toHaveURL(/events/);
        await expect(page.locator("div[class*='lg'] h1")).toHaveText(title);
        await expect(page.locator("div[class*='grid'] p[class*='text-sm']").last()).toHaveText(price);
        //step 9 -return back to Event card page and verifying atleat 3 cards are present
        await page.goBack();
        await search.clear();
        await category.selectOption('All Categories');
        await city.selectOption('All Cities');
        await expect.poll(async () => await EventCard.count()).toBeGreaterThan(2);
        //expect(await EventCard.count()).toBeGreaterThan(2);


    });

});