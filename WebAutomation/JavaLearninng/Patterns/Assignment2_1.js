let pattern = ""
i=5
while(i>=1){
    j=1     
        while(j<=i){  
            pattern=pattern + j +" "
            j++
        }
    pattern=pattern+"\n"
    i--
}
console.log(pattern)