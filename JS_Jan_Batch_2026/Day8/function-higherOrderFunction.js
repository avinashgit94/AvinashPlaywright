
function sample(name,callback)
{
   console.log("Start " + name)
   callback()
   console.log("End " + name)
}

sample("Test", function()
{
    console.log("This is callback function")
    
})





