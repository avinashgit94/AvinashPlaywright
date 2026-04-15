import {test,expect} from "@playwright/test"

test("Exam2", async function({browser})
{
    let context = await browser.newContext()

    let page = await context.newPage(browser)

    await page.goto("https://freelance-learn-automation.vercel.app/login")

    await page.getByPlaceholder("Enter Email").fill("admin@email.com")

    await page.getByPlaceholder("Enter Password").fill("admin@123")

    await page.locator("//button[@type='submit']").click()

    await page.getByText('Manage', { exact: true }).hover()

    let newtab = context.waitForEvent("page")

   await page.locator("//a[@href='/category/manage']").click()

   let newpage = await newtab

    newpage.on('dialog', async dialog => 
    {
         let msg = dialog.message()
        console.log(`Alert Message is ` + msg)

        expect(msg).toBe("Enter a Category Name")
        await dialog.accept("JS2");  
    });

   await newpage.getByText("Add New Category ").click()

   await expect(newpage.locator("//td[text()='JS2']")).toBeVisible();

   await newpage.locator("//tbody/tr[6]/td[2]/button[1]").click();

   await newpage.locator("//button[@class='action-btn'][normalize-space()='Delete']").click();

   await expect(newpage.locator("//td[text()='JS2']")).not.toBeVisible();

   

  



    
})