import{test,expect} from "@playwright/test"
test("login",async({page})=>{
await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/dashboard/index")


await page.locator("#user-name").fill("standard_user")
await page.locator("#password").fill("secret_sauce")
await page.click("#login-button")
await page.waitForTimeout(3000)

})
