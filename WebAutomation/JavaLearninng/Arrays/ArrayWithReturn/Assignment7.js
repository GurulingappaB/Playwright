function countConsonants() {
    str = "Guruling Sajjan"
  const vowels = "aeiouAEIOU";
  let count = 0;

  for (let char of str) {
    if (vowels.includes(char)) {
      
    }else{
        count++
    }
  }
  return count;
}
console.log(countConsonants());