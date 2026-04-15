import {test} from "@playwright/test"

test("Test 1", function(){
    console.log("Test1 Executed");
})

test("Test 2", function(){
    console.log("Test2 Executed");
})

test.skip("Test 3", function(){
    console.log("Test3 Executed");
})

test("Test 4", function(){
    console.log("Test4 Executed");
})


// test.only : will run only that perticular test
// test.skip : this will run all the test only skip only that perticular test, Sometime because of some bug 
// we want to skip 1 perticular test, so use this