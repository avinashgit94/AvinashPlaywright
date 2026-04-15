let fname = "JavaScript"

let newfname = fname.toLowerCase() // to lower case

console.log(newfname);
console.log(fname);

let newfname1 = fname.toUpperCase() // to upper case
console.log(newfname1);

fname = fname.toUpperCase() // This is looks like mutation but actually it is not
console.log(fname);         // JS remains unchanged after method you got new string 
                           // and you have reassigned to execting variable

