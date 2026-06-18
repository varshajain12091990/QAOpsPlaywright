const {test,expect} = require('@playwright/test');

test('First Automation script', async ({browser}) =>
{
    const context = await browser.newContext();
    const page = await context.newPage();
await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
//console.log(await page.title())
//await expect(page).toHaveTitle("Google");
await page.locator("input#username").fill("rahulshetty");
await page.locator("[type='password']").fill("Learning@830$3mK2");
await page.locator("#signInBtn").click();
console.log (await page.locator("[style*='block']").textContent());
await expect(page.locator("[style*='block']")).toContainText('Incorrect');
await page.locator("input#username").fill("");
await page.locator("input#username").fill("rahulshettyacademy");
await page.locator("#signInBtn").click();
console.log (await page.locator(".card-title a").nth(0).textContent());
}
)