function Homeloan()
{
    return 50000
}

function Carloan()
{
    return 20000
}

function MonthlyExpense()
{
    return 10000
}


function Totalexpense()
{
    console.log(`My monthly expenses is ${Homeloan() + Carloan() + MonthlyExpense()}`);
}

Totalexpense()