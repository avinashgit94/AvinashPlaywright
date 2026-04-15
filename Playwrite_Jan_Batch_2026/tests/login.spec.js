import {test,expect} from "@playwright/test"

test("Login Test", async function({page})
{
   await page.goto("https://freelance-learn-automation.vercel.app/login")

   await page.locator("#email1").fill("admin@email.com")
   
   await page.locator("#password1").pressSequentially("admin@123",{delay:200})

   // await page.locator(".submit-btn").click()

   await page.getByText("Sign in").nth(1).click()
})

test.skip("Login Test 1", async function({page})
{
   await page.goto("https://freelance-learn-automation.vercel.app/login")

   // await expect(page).toHaveTitle("Learn Automation Courses") //full comparision

   await expect(page).toHaveTitle(/Automation/)  // Partial match
})