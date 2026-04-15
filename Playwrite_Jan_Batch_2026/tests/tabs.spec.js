import{test,expect} from "@playwright/test"

test("Multiple tabs", async function({browser})
{

    let context = await browser.newContext()

    let page = await context.newPage()

    await page.goto("https://freelance-learn-automation.vercel.app/login")

    let newtab = context.waitForEvent("page")

    await page.locator("//a[contains(@href,'facebook')]").nth(0).click();

    let newpage = await newtab

    await newpage.getByLabel('Email address or phone number').fill("Avinash")

})