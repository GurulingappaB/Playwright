//) Write a function for given array read second half of the Elements?

function readSecHalf(){
    let half = []
    for(let i=(arr.length/2);i<arr.length;i++){
       half.push(arr[i])
    }
    return half
}
let arr = [1,2,3,4,5,6,7,8,9,10] 
console.log(readSecHalf(arr))