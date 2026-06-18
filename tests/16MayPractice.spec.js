const {test,expect} = require('@playwright/test');

test("16thMayPractice", async ({browser})=>
{
const context = await browser.newContext();
const page = await context.newPage();
const userEmail = page.locator("#userEmail");
const userPassword = page.locator("#userPassword");
const login = page.locator("[value = 'Login']");
const loadHomePage = page.locator(".card-body ");
await page.goto("https://rahulshettyacademy.com/client");
await userEmail.fill("varsha.jain.sscet@gmail.com")
await userPassword.fill("Study@29");
await login.click();
//await loadHomePage.first().waitForLoadState('Network idle');
await loadHomePage.first().waitFor();
const productsCount = await loadHomePage.count();
console.log(productsCount);
for (let i =0; i<productsCount; ++i)
{
const productsAdded = loadHomePage.nth(i).locator("b").textContent();
if (productsAdded === "ADIDAS ORIGINAL" )
{
    loadHomePage.nth(i).locator("text =  Add To Cart").click();
}

}

}

)