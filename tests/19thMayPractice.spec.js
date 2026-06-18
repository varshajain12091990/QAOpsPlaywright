const {test, expect} = require('@playwright/test');

test("19th May Practice", async ({page}) =>
{
await page.goto("https://eventhub.rahulshettyacademy.com/login");
await page.getByPlaceholder("you@email.com").fill("varsha.jain.sscet@gmail.com");
await page.locator("#password").fill("Study@29");
await page.getByRole("button",{name:'Sign In'}).click();
 await expect(page.getByRole('link', { name: 'Browse Events →' })).toBeVisible();
await page.locator("[alt='Dilli Diwali Mela']").waitFor();

await page.locator("#nav-events").click();
await page.locator("[alt='Dilli Diwali Mela']").waitFor();
await page.locator("button[type='button']").click();
await page.getByPlaceholder("Event title").waitFor();
 const eventTitle = `Test Event ${Date.now()}`;

  // Located by id (explicit on the component)
  await page.locator('#event-title-input').fill(eventTitle);

  // Description — only textarea in the form
  await page.locator('#admin-event-form textarea').fill('Playwright test event');

  // Located by label (Select auto-generates id from label text)
  await page.getByLabel('City').fill('Test City');
  await page.getByLabel('Venue').fill('Test Venue');

  // datetime-local input — located by label
  await page.getByLabel('Event Date & Time').fill('2027-12-31T10:00');

  await page.getByLabel('Price ($)').fill('100');
  await page.getByLabel('Total Seats').fill('50');

  // Located by id
  await page.locator('#add-event-btn').click();

  // Wait for success toast
  await expect(page.getByText('Event created!')).toBeVisible();

  console.log(`Created event: "${eventTitle}"`);

await page.locator("#nav-events").click();
await page.locator("[alt='Dilli Diwali Mela']").waitFor();



}
)