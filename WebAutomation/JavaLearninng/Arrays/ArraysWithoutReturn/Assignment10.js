//Write a function to display count of Prime numbers in between 1 to 100?
function primeNum(){
    let start=1
    let end=100
    for (let num = start; num <= end; num++) {
    let isPrime = true;

     for (let i = 2; i <= Math.sqrt(num); i++) {
     if (num % i === 0) {
        isPrime = false;
         break;
        }
    }

     if (isPrime) {
        console.log(num);
    }
}
}
primeNum()