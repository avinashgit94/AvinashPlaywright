import {test,expect} from "@playwright/test"

test("All Links on page", async function({page})
{
    await page.goto("https://playwright.dev/")

    let getallLinks = page.locator("//a[@href]")

    let numbersOFLink = await getallLinks.count();

    console.log(`All Links on Page ` + numbersOFLink);

    for(let i =0 ; i<numbersOFLink ; i++)
    {
        let hrefValues = await getallLinks.nth(i).getAttribute("href");
        console.log(hrefValues);
    }
})

test("All Image on page", async function({page})
{
    await page.goto("https://playwright.dev/")

    let getallImages = page.locator("//img[@src]")

    let numbersOFImage = await getallImages.count();

    console.log(`All Images on Page ` + numbersOFImage);

    for(let i =0 ; i<numbersOFImage ; i++)
    {
        let srcValues = await getallImages.nth(i).getAttribute("src");
        console.log(srcValues);
    }
})