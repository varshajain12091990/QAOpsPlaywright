const {test, expect} = require('@playwright/test');

test("Practice on 17th", async ({browser}) =>
{
const context = await browser.newContext();
const page = await context.newPage();
await page.goto("https://rahulshettyacademy.com/client/#/auth/login");
const userEmail = page.locator("[type = 'email']");
const password = page.locator("#userPassword");
const login = page.locator("#login");
const productsAll = page.locator(".card-body");
const productsToSelect = "ADIDAS ORIGINAL";

await userEmail.fill("varsha.jain.sscet@gmail.com");
await password.fill("Study@29");
await login.click();
await productsAll.first().waitFor();
const productsCount = await productsAll.count();

console.log(productsCount);
for (let i=0; i<productsCount; ++i){
const productSelected = await productsAll.nth(i).locator("b").textContent();
 if (productSelected === productsToSelect){
  console.log(productSelected);
   await productsAll.nth(i).locator("text =  Add To Cart").click();
   break;
 }

}
const cartButtonTop = page.locator("[routerlink='/dashboard/cart']");
await cartButtonTop.click();
await page.locator(".even ").first().waitFor();
const itemsSelectedVisibility = await page.locator(".even ");
const itemsSelectedCount = await itemsSelectedVisibility.count();

for (let i=0; i<itemsSelectedCount; ++i){
const itemSelected = await itemsSelectedVisibility.nth(i).locator("h3:has-text('ADIDAS ORIGINAL')").isVisible();
  expect(itemSelected).toBeTruthy();
   await page.locator("text=Checkout").click();
 }

await page.locator("[placeholder='Select Country']").pressSequentially("ind", { delay: 150 });
await page.locator(".ta-results").waitFor();
const dropdownValues = await page.locator(".ta-results button")
const dropdownValuesCount =await  dropdownValues.count();
console.log(dropdownValuesCount);

for (let i = 0; i < dropdownValuesCount; ++i) {
      const text = await dropdownValues.nth(i).textContent();
      if (text === " India") {
         await dropdownValues.nth(i).click();
         break;
      }
   }
}

)