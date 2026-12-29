//5 assign prime numbers 50 to 100 into an array and read Elements from an array?


function getPrimesUpTo(min,max) {
  const primes = [];
  for (let i = min; i <= max; i++) {
    if (isPrime(i)) {
      primes.push(i);
    }
  }
  return primes;
}
function isPrime(num) {

  if (num === 1) {  
    return false;   
  } else if (num === 2) {
    return true;     
  } else {
    for (let i = 2; i < num; i++) { 
      if (num % i === 0) { 
        return false; 
      }
    }
    return true; 
  }
}

console.log(getPrimesUpTo(50,100)); 

