//assign numbers 1 to 100 into array which are divisible by 9, and find sum of all Elements?

function divisiblebyNine(){
    let arr=[]
    let sum=0
    for(let i=1; i<=100;i++){
        if(i%9==0){
            arr.push(i)

        }
    }
    for(let i=0;i<arr.length;i++){
    console.log(arr[i])
    sum=sum+arr[i]
}
console.log("Sum of divisible 9 numbers count between 1 to 100 is: "+ sum)
}
divisiblebyNine()
