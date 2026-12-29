let rows = 5;
let num1 = 1;
for (let i = 1; i <= rows; i++) {
  let line = "";
  for (let j = 1; j <= i; j++) {
    line += num1 + " ";
  }
  console.log(line);
}