let pattern=''
let i=5
do{   
   
   let  j=1
    do{
        pattern=pattern + j +" "
        j++
    }while(j<=i)  
        i--
     pattern=pattern+"\n"
 }while(i>=1)
console.log(pattern)
