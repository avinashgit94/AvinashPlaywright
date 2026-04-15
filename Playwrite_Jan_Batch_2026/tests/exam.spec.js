import {test,expect} from "@playwright/test"

test("Exam Login Test", async function({page})
{
    await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login")

    await expect(page).toHaveTitle(/OrangeHRM/)

    await page.locator('[name="username"]').fill("Admin")

    await page.locator('[name="password"]').fill("admin123")

    await page.locator('[type="submit"]').click()

    await expect(page).toHaveURL("https://opensource-demo.orangehrmlive.com/web/index.php/dashboard/index")
    
    await page.locator(".oxd-userdropdown-img").click()

    await page.getByText("Logout").click()

    await expect(page).toHaveURL("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login")

})