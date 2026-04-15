import{test, expect} from "@playwright/test"

test("Multiple Elements", async function({page})
{
    await page.goto("https://www.google.com/");

    await page.locator("//textarea[@title='Search']").fill("Mukesh Otwani ");

    let allElements = page.locator("//ul[@role = 'listbox']/li");

    let totalElements = await allElements.count();

    console.log(`Total Elements are ` + totalElements);

    for(let i =0 ; i<totalElements ; i++)
    {
        let text = await allElements.nth(i).innerText();

        await page.waitForTimeout(1000);

        console.log(text);

        if(text.includes("api testing"))
        {
            await allElements.nth(i).click();

            await page.waitForTimeout(5000);
            break;
        }

    }








})