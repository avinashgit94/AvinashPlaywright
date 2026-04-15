import {test, expect} from "@playwright/test"

test("Prequal", async function({page})
{
    test.setTimeout(0);

    await page.goto("https://prequalification.acceptance.ygreneworks.com/prequal")
    await page.waitForLoadState("load");

    const address = page.getByRole('combobox', { name: 'e.g. 12 Main St, Aptos, CA 95003' });
    await address.click();
    await address.type("14213 SW 120TH CT", { delay: 100 });
    await page.waitForTimeout(2000);
    await page.keyboard.press("Enter");

    

    await page.getByRole('textbox', { name: 'Email Address' }).fill("TestingPlaywright2@gmail.com")
    await page.getByPlaceholder("e.g. 8123458432").fill("9799887402")
    await page.getByText(" Heating & Cooling ").click();
    await page.getByRole('option', { name: 'Now' }).click();
    await page.locator('div.mat-ripple.mat-ripple-receiver.ng-star-inserted').click();
    await page.locator("//button[@class='button-wrapper']//div[@class='mat-ripple mat-ripple-receiver ng-star-inserted']").click();

    // await page.waitForLoadState("networkidle")



    await page.locator("//span[text()='Add']").click();
    await page.getByText('Estimated Project Cost').fill("20000")
    await page.locator('#mat-radio-1-input').click()
    await page.locator('#mat-radio-2-input').click();
    await page.getByLabel('Contractor Name').fill("Avi");
    const doneBtn = page.getByText('DONE', { exact: true });
    await expect(doneBtn).toBeVisible({ timeout: 10000 });
    await doneBtn.click();

    await page.locator('button.button-wrapper').locator('div').nth(2).click();
})