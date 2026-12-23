let n = 10;
let first = 0, second = 1;

console.log("First 10 Fibonacci numbers:");

for (let i = 1; i <= n; i++) {
  console.log(first);
  
  let next = first + second;
  first = second;
  second = next;
}