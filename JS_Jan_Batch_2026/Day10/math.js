
// either you can export single function OR variable OR Object OR class one by one
// oy you can export them at the end

export function add(num1,num2) // here individual also we can export using 'export'
{
    return num1+num2
}

function sub(num1,num2)
{
    return num1-num2
}

function multi(num1,num2)
{
    return num1*num2
}

function div(num1,num2)
{
    return num1/num2
}

export {sub, multi, div} // here all together also we can export using 'export'
