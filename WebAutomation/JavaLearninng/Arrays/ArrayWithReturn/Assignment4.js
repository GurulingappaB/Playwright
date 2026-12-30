//4) Write a function  for a given String display uppercase and lowercase characters?

function toUpper(str1){
    let up = str1.toUpperCase()
    return up
}

function toLower(str1){
    let low = str1.toLowerCase()
    return low
}

let str1 = "Bangalore is garden city"
console.log(toUpper(str1))
console.log(toLower(str1))