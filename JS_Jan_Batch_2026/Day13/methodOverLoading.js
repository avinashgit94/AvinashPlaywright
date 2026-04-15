class calculator
{
    add(num1,num2)
    {
        return num1 + num2;
    }

    add(num1,num2,num3)
    {
        return num1 + num2 + num3;
    }

}

let cal = new calculator()
let result = cal.add(12,13,2)
console.log(result);