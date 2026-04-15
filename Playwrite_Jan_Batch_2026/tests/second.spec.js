import{test,expect} from "@playwright/test"

test("expect Example 1", function()
{
   let number = 30

   expect(number).toBe(30);
   expect(number).toBeGreaterThan(20);
   expect(number).toBeLessThanOrEqual(50); 
})

test("expect Example 2", function()
{
    let name = "Avinash Goutam"

    expect(name).toBe("Avinash Goutam");
    expect(name).toContain("Avinash");
    expect(name.startsWith("Avi")).toBeTruthy(); // boolean, and will give true
    expect(name.startsWith("swa")).toBeFalsy();  // negative condition, // boolean, and will give true
})

