let pattern=""
 let s = "PROGRAM"
for(let i=s.length; i>=1; i--){
    for(let j=0;j<i;j++){
        pattern+=s[j]+" "
    }
    pattern=pattern+"\n"
}
console.log(pattern)