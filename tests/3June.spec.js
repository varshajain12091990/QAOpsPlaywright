const {test,expect} = require('@playwright/test');

test("Test Automation Script",async({browser})=>

{
 const context = await browser.newContext();
 const page = await context.newPage();
 const email = "varsha.jain.sscet@gmail.com"
 const producttoselect = "ZARA COAT 3"
 const countrySelected = " India"
 await page.goto("https://rahulshettyacademy.com/client");
   await page.locator("[type ='email']").fill(email);
   await page.locator("#userPassword").fill("Study@29");
   await page.locator("text=Login").click();
   const products = page.locator(".card-body")
   await products.first().waitFor();
   const count = await products.count();
   console.log(count)
   for (let i =0; i<count;i++){
       const productsselected = await products.locator("b").nth(i).textContent()
       console.log(productsselected);
        if (productsselected == producttoselect){
           await products.nth(i).locator("text = Add To Cart").click();
           break;
        }

   }
  
   await page.locator("[routerlink*='cart']").click();
   //await page.pause();
 
   await page.locator(".even ").first().waitFor();
   const bool = await page.locator("h3:has-text('ZARA COAT 3')").isVisible();
   expect(bool).toBeTruthy();
   const orderId = page.locator(".itemNumber").textContent();
   console.log("order no is"+orderId);
   await page.locator("[type = 'button']").last().click();
   await page.locator("[placeholder = 'Select Country']").pressSequentially("Ind", { delay: 150 });
   await page.locator(".ta-results").waitFor();
   const dropdownValues = page.locator(".ta-results button");
   const count1 = await dropdownValues.count();
   for(let i= 0;i<count1;i++){

    const valuesSelected = await dropdownValues.nth(i).textContent();
    console.log(valuesSelected);
    if (valuesSelected == countrySelected){
        await dropdownValues.nth(i).click();
        break;
    }

   }
   await page.locator("text =Place Order ").click();
   await page.locator(".hero-primary").waitFor();
   const orderMessage = await page.locator(".hero-primary").textContent();
   console.log(orderMessage)
   await expect(page.locator(".hero-primary")).toContainText(" Thankyou for the order. ");
   const orderIdPage = await page.locator(".ng-star-inserted .em-spacer-1 label").last().textContent();
   console.log(orderIdPage);
   await page.locator(".ng-star-inserted .em-spacer-1 label").first().click();
   await page.locator(".ng-star-inserted").first().waitFor();
   const rows = await page.locator("tbody tr");
 
 
   for (let i = 0; i < await rows.count(); ++i) {
      const rowOrderId = await rows.nth(i).locator("th").textContent();
      if (orderId.includes(rowOrderId)) {
         await rows.nth(i).locator("button").first().click();
         break;
      }
   }




}
)