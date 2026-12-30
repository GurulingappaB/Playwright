//Write a function for a given string display count of uppercase and count of lowercase characters?

function numOfChars(str1){
    UppCount=0
    LowCount=0
    str=str1
    for(let i=0;i<=str.length;i++){
        let ascii= str.charCodeAt(i)
        if(ascii>=65 && ascii<=90){
            UppCount++
        }else if (ascii>=97 && ascii<=122){
            LowCount++
        }
    }  
}
let str = "Bangalore Is a Garden City"
if(numOfChars(str)){
    console.log("Number Upper case letters are: "+ UppCount)

}
else{
console.log("Number Lower case letters are: "+ LowCount)
}