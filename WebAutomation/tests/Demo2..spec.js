const {test, expect} = require("@playwright/test")
 
test("Guru Playwright Test", function display(){

    console.log("Welcome to Guru Playwright Test using Named Function")

})
 
test("Mallu Playwright Test", function(){

    console.log("Welcome to Mallu Playwright Test using Anonymous Function")

})
 
test("Rahul Playwright Test",()=>{

    console.log("Welcome to Rahul Playwright Test using Arrow Function")

})