import {readFile} from "fs/promises"

console.log("Starting reading text file");

let data =  await readtextFile()
console.log("Data from text file is = " + data); 

console.log ("finish the reading of text file");



async function readtextFile()
{
   let data = await readFile("sample.txt") 
   return data
}