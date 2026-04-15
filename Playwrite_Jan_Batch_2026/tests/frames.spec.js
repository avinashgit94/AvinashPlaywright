import {test,expect} from "@playwright/test"

test("Login Test", async function({page})
{
   await page.goto("https://www.redbus.in/")

   await page.getByRole('button', { name: 'Account' }).click()

   await page.getByRole('button', { name: 'Log in' }).click()

   await page.frameLocator("//iframe[@title='Sign in with Google Button']")
             .locator("//span[text()='Sign in with Google']").click();







})

