function isPrime(num) {
  if (num <= 1) return false;
  
  for (let i = 2; i <= Math.sqrt(num); i++) {
    if (num % i === 0) {
      return false; // Not a prime number
    }
  }
  return true; // Prime number
}

function getPrimes(max) {
  const primes = [];
  
  for (let i = 1; i <= max; i++) {
    if (isPrime(i)) {
      primes.push(i);
    }
  }
  return primes; // Returns the final array
}

const primeNumbers = getPrimes(100);
console.log(primeNumbers);