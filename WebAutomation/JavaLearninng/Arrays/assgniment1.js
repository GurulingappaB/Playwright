// 1. Programmatically assign odd numbers from 91 to 61 into an array and find count of odd numbers?
let count = ''
function displayOddNum(){
    let oddArray=[]
    for(let i=91;i>=61;i--){
    if(i%2!=0){
        oddArray.push(i)
        }
    }
    count=oddArray.length
}
displayOddNum()
console.log("Number of odd number between 91 to 61 is: "+ count)


