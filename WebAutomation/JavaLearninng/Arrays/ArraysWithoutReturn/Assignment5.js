//Write a function for a given string display count of uppercase and count of lowercase characters?

function numOfChars(){
    UppCount=0
    LowCount=0
    let str = "Bangalore Is a Garden City"
    for(let i=0;i<=str.length;i++){
        let ascii= str.charCodeAt(i)
        if(ascii>=65 && ascii<=90){
            UppCount++
        }else if (ascii>=97 && ascii<=122){
            LowCount++
        }
    }
    console.log("Number Upper case letters are: "+ UppCount)
    console.log("Number Lower case letters are: "+ LowCount)
}
numOfChars()