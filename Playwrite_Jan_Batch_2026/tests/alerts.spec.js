import {test,expect} from "@playwright/test"

test("Alerts", async function({page})
{

    page.on("dialog", async dialog=>
    {
        let msg = dialog.message()
        console.log(`Alert Message is ` + msg)

        expect(msg).toBe("I am a JS Confirm")

        await dialog.accept()

        //await dialog.dismiss()
             

    })
    
    await page.goto("https://the-internet.herokuapp.com/javascript_alerts")

    await page.getByText("Click for JS Confirm").click();

    

})