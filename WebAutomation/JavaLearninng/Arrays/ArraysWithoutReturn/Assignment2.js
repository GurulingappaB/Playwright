//2) Write a function for the given integer array find sum of all Elements?

function sumOfAllElements(){
    sum=0
    let arr = [10,20,30,40]
    for(let i=0;i<arr.length;i++)
    {
        sum+=arr[i]
    }
    console.log("Sum of all elee=ments: "+ sum)
}
sumOfAllElements()