console.log("Start")


try
{
   console.log(a);
   
}

catch(error)
{
    console.log("something went wrong please try later");
    console.log(error.name);
    console.log(error.message);
}

finally
{
    console.log("Colosing the connection");
}

console.log("End");