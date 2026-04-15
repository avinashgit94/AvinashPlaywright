

import {employee} from './Employes.js'

class QA extends employee
{
    writeTestcases()
 {
    console.log("QA need to write Manual Testcases everyday");
 }
}



let emp1 = new QA()
emp1.login()
emp1.writeTestcases()
