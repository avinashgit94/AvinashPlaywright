let user = {
              "name" : "Avinash",
              "age"  : 30,
              "Skills" : "Automation",
              "UserAvailable": false,
              "PhoneNumber" : [22334455, 123456, 987665],  // Arrays
              "address":                   // This is called as nested Object
                        { 
                           "FlatNo" : 122,
                           "SocietyName" : "One Good earth",
                           "Sector" : 71,
                           "City" : "Gurgugram",
                           "State" : "HR",
                           "PinCode" : 122101
                         }   
           }
// . dot annotation
console.log(user);
console.log(user.name);
console.log(user.age);
console.log(user.PhoneNumber);
console.log(user.PhoneNumber[1]); // [] array index
console.log(user.address);
console.log(user.address.FlatNo);  // nested JSON object
console.log(user.address.State)

