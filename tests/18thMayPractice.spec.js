const {test, expect} = require('@playwright/test');

test("Practice on 18th", async ({browser}) =>
{
const context = await browser.newContext();
const page = await context.newPage();
await page.goto("https://rahulshettyacademy.com/client/#/auth/login");
const userEmail = page.getByPlaceholder("email@example.com");
const password = page.getByPlaceholder("enter your passsword");
const login = page.getByRole("button",{name:"Login"});
await userEmail.fill("varsha.jain.sscet@gmail.com");
await password.fill("Study@29");
await login.click();
await page.waitForLoadState('networkidle');
await page.locator(".card-body b").first().waitFor();

}
)
test("Practice on 18th aug", async ({browser}) =>
{
const context = await browser.newContext();
const page = await context.newPage();
const month = 6;
const year = 2027;
const date = 18;
await page.goto("https://rahulshettyacademy.com/seleniumPractise/#/offers");
await page.locator(".react-date-picker__calendar-button__icon").click();
await page.locator(".react-calendar__navigation__label__labelText").click();
await page.locator(".react-calendar__navigation__label__labelText").click();
await page.getByText(year).click();
await page.locator(".react-calendar__year-view__months__month").nth(Number(month)).click();
await page.getByText(date).click();



}
)