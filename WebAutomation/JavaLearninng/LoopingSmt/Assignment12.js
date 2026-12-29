 let sum = 0
for(let num=10;num<=50;num++){
    let flag =0
for(let i=2;i<num;i++){
    if(num%i==0){
        flag=flag+1
        break
    }
}
if(flag==0){
    console.log(num)    
    sum = sum + num
    }
}
console.log("sum: " + sum)
