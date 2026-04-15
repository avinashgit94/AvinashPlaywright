class employee
{
    login()
    {
        console.log("Employee need to login  everyday Monday to Friday");      
    }
}

class QA extends employee
{
 writeTestcases()
 {
    console.log("QA need to write Manual Testcases everyday");
 }
}

class AutomationTesting extends QA
{
    writeAutomationTest()
    {
        console.log("Automation Test engg needs to write test script everyday");
    }
}

let user1 = new AutomationTesting()
user1.login()
user1.writeTestcases()
user1.writeAutomationTest()



