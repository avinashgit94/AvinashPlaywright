import { add, sub, multi, div} from "./math.js";
import {sname, QA, skills} from "./variable-export.js";

let AddResult = add(12,12)

console.log("Sum is " + AddResult);

let SubResult = sub(12,12)

console.log("Sub is " + SubResult);

let MultiResult = multi(12,12)

console.log("Multi is " + MultiResult);

let DivResult = div(12,12)

console.log("Div is " + DivResult);

console.log("Subject name is "+ sname);

console.log(QA);

console.log("Skills knowledge is "+ skills);