import {test,expect} from "@playwright/test"

test("Registration Form", async function({page})
{
   await page.goto("https://freelance-learn-automation.vercel.app/signup");

   await expect(page.getByRole('button', { name: 'Sign up' })).toBeDisabled();

   await page.getByPlaceholder("Name").fill("Swati");

   await page.getByPlaceholder("Email").fill("Swati2@gmail.com");

   await page.getByPlaceholder("Password").fill("SWATI1234");

   await page.locator("//label[text()='JS']/preceding::input[1]").click();

   await page.locator("//input[@value='Female']").click();

   await expect(page.locator("//input[@value='Female']")).toBeChecked();

   await page.locator("#state").selectOption({value:'Rajasthan'});

   await page.locator("#state").selectOption({label:"Haryana"});

   await page.locator("#hobbies").selectOption(["Playing","Reading","Dancing"]);

   await expect(page.getByRole('button', { name: 'Sign up' })).toBeEnabled();

   await page.getByRole('button', { name: 'Sign up' }).click();

   await expect (page.getByText("Signup successfully, Please login!")).toBeVisible()

})




