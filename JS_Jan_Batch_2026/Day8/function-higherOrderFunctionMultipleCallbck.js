
function sample(name,callback1,callback2,callback3, callback4)
{
    console.log("Name is " + name);

    callback1()
    callback2()
    callback3()
    callback4()
    
    console.log("Name is " + name); 
}


sample("Avinash", function()
{
   console.log("1st callback");
    
},

function()
{
    console.log("2nd callback");
    
},

function()
{
    console.log("3rd callback");
    
},

function()
{
    console.log("4th callback");
    
})
