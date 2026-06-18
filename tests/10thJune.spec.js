const { test,expect } = require("@playwright/test")

test.only('Automation full code',async ({browser}) =>
{
 const context = await browser.newContext();
 const page = await context.newPage();
 const email = page.locator("[placeholder ='email@example.com']");
 const password = page.locator("#userPassword");
 const login = page.locator(".btn");
 const allProducts = page.locator(".card-body b");
 const productsTile = page.locator(".card-body");
 const productstoAddInCart = "iphone 13 pro";
 const addToCart = page.locator(".card-body");
 await page.goto("https://rahulshettyacademy.com/client/#/auth/login");
 await email.fill("varsha.jain.sscet@gmail.com");
 await password.fill("Study@29");
 await login.click();
 await allProducts.first().waitFor();
 console.log(await allProducts.allTextContents());
const count = await allProducts.count();
 for(let i=0; i<count;i++){
   const productsSelected = await productsTile.nth(i).locator("b").textContent();
   console.log(productsSelected);

   if (productsSelected ===productstoAddInCart){
       
        await productsTile.nth(i).locator("text = Add To Cart").click();
        break;

   }
 }
 
 await page.locator("[routerlink*='cart']").click();
 await page.locator(".cartSection").first().waitFor();
 const bool = await page.locator("h3:has-text('iphone 13 pro')");
 expect(bool).toBeTruthy();
 await page.locator("text = Checkout").click();
 const countrySelct= page.locator("[placeholder='Select Country']")
  await page.locator("[placeholder='Select Country']").pressSequentially("Ind",{delay:150});
await page.locator(".ta-results").waitFor();

 const dropdownValues = page.locator("button .ng-star-inserted");
   const count1 = await dropdownValues.count();
   const countrySelected = " India"
   for(let i= 0;i<count1;i++){

    const valuesSelected = await dropdownValues.nth(i).textContent();
    console.log(valuesSelected);
    if (valuesSelected == countrySelected){
        await dropdownValues.nth(i).click();
        break;
    }

   }

 await page.locator(".action__submit ").click();
 await page.locator(".hero-primary").waitFor();
 const orderMessage = await page.locator(".hero-primary").textContent();
 console.log(orderMessage);
  const orderId = await page.locator("label.ng-star-inserted").textContent();
  console.log(orderId);

await page.locator("label[routerlink*='myorders']").click();
await page.locator("table.ng-star-inserted").waitFor();
const orderRows = page.locator("tbody tr");
const countRows = await page.locator("tbody tr").count();
console.log(countRows);
for(let i=0; i<countRows; i++){
      const orderIdDetailPage = await orderRows.nth(i).locator("th").textContent();
       console.log(orderIdDetailPage);
    if (orderId.includes(orderIdDetailPage)){
        await orderRows.nth(i).locator("td button").first().click();
        break;

}
}
await page.locator("div.ng-star-inserted").first().waitFor();
const orderIdSummaryPage = await page.locator(".col-text").textContent();
console.log("Id in summary page "+orderIdSummaryPage);







}








)
