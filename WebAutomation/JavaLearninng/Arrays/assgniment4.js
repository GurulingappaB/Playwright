//4. Programmatically assign first 10 fib numbers into an array and Read Elements in Reverse order?

function generateFibonacci(n) {
  if (n <= 0) 
    return [];
  if (n === 1) 
    return [0];

  const series = [0, 1];
  for (let i = 2; i < n; i++) 
    {
    series.push(series[i - 1] + series[i - 2]);
  }
  return series;
}
array=generateFibonacci(10)
for(let i=array.length-1;i>=0;i--){
    console.log(array[i])
}




