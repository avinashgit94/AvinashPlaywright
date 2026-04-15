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

let hl = Homeloan()
let cl = Carloan()
let me = MonthlyExpense()

function Totalexpense()
{
    console.log(`My monthly expenses is ${hl+cl+me}`);
}

Totalexpense()