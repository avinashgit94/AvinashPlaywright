let responseCode = 700

if(responseCode === 200)
{
    console.log("Test Passed");
}

else if(responseCode === 404)
{
    console.log("Page not found");
}

else if(responseCode === 500)
{
    console.log("Server error");
}

else
{
    console.log("Unknown Status");
}

