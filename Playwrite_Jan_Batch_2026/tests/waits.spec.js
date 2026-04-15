import {test,expect} from "@playwright/test"

test("Waits in Playwright", async function({page})
{
    // test.setTimeout(0) //NO time restricting

    // test.setTimeout(30000) // max it will wait for 5 mins or 300 secs

    await page.goto("https://freelance-learn-automation.vercel.app/login");

    await page.locator("PW").fill("AVINASH", {timeout:4000});

    // wait for URL
    await page.waitForURL("**/payment",{timeout:60000});
 
    //wait for events
    await page.waitForEvent("page",{timeout:45000})

    await page.waitForEvent("dialog",{timeout:50000})

    await page.waitForEvent("domcontentloaded", {timeout:45000})
    

})