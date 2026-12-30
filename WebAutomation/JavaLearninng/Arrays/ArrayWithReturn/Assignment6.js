// Write a function for given string find count of Vowels?
function countVowels() {
  const vowels = "aeiouAEIOU";
  let count = 0;
  for (let char of str) {
    if (vowels.includes(char)) {
      count++;
    }
  }
  return count;
}

let  str = "Guruling Sajjan"
console.log(countVowels(str));