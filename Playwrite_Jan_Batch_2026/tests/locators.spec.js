import {test,expect} from "@playwright/test"

test("Locators test", async function({page})
{
     await page.goto("https://freelance-learn-automation.vercel.app/login")

     // await page.getByText('New user? Signup', { exact: true }).click();

     // await page.getByText('New user').click();

     await page.getByRole('textbox')

     
    
})