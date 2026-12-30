//Write a function for given array read first half of the Elements?
function firstHalfElements2(arr){
    let half=[]
    for(let i=0;i<arr.length/2;i++){
        half.push(arr[i])
    }
    return half
}
 
 
console.log(firstHalfElements2([1,2,3,4,5,6]))