import {readFile} from "fs/promises"

console.log("Starting reading text file");

let data = await readFile("sample.txt") // file reading is async task
console.log("Data from text file is = " + data); 

console.log ("finish the reading of text file");

