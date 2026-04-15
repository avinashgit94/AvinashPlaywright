class user 
{
    Username = "Avinash@gmail.com"
    #Password = "Test1234$"

    showcredentials()
    {
        console.log("Credential are "+ this.Username + " Password is "+ this.#Password)
    }
}

let user1 = new user()
console.log(user1.Username);
console.log(user1.Password);

user1.showcredentials()


