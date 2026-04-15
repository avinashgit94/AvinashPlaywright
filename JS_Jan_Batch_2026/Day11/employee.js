class employee
{
    //this keyword means current object
    constructor(empId, empName, empEmail, empPhone )
    {
        this.EmployeeID = empId
        this.EmployeeName = empName
        this.EmployeeEmail = empEmail
        this.EmployeePhone = empPhone
    }

    showEmployeeDetails()
  {
    console.log("Employee ID is " + this.EmployeeID);
    console.log("Employee Name is " + this.EmployeeName);
    console.log("Employee Email is " + this.EmployeeEmail);
    console.log("Employee Phone is " + this.EmployeePhone);
   }
}

  

let emp1 = new employee(1111, "Avinash", "avinash@gmail.com", 1234)
let emp2 = new employee(2222, "Goutam", "goutam@gmail.com", 5678)

console.log(emp1.EmployeeEmail);
console.log(emp2.EmployeePhone);

emp2.showEmployeeDetails()

