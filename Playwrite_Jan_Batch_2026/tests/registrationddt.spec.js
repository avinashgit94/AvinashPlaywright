import {test,expect} from "@playwright/test"
import testdata from "../testdata/registration.json"

for(let data of testdata)
{

test(`Registration New user- ${data.testID}`, async function({page})
{
   await page.goto("https://freelance-learn-automation.vercel.app/signup");

   await expect(page.getByRole('button', { name: 'Sign up' })).toBeDisabled();

   await page.getByPlaceholder("Name").fill(data.name);

   const datetime = Date.now();

   await page.getByPlaceholder("Email").fill(`${data.email}${datetime}@gmail.com`);

   await page.getByPlaceholder("Password").fill(data.password);

   await page.getByText(data.courses).click()

   await page.locator(`//input[@value='${data.gender}']`).click();

   await expect(page.locator(`//input[@value='${data.gender}']`)).toBeChecked();

   await page.locator("#state").selectOption({value:data.state});

   await page.locator("#hobbies").selectOption(data.hobbies);

   await expect(page.getByRole('button', { name: 'Sign up' })).toBeEnabled();

   await page.getByRole('button', { name: 'Sign up' }).click();

   await expect (page.getByText("Signup successfully, Please login!")).toBeVisible()

})

}




