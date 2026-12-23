let oddSum = 0;
let evenSum = 0;
for(let i=1; i<=500 ; i++) {
    if(i%2==0){
        evenSum ++
    }   
    else{
        oddSum ++
    }   
}
console.log("The sum of odd numbers is: " + oddSum);
console.log("The sum of even numbers is: " + evenSum);  
