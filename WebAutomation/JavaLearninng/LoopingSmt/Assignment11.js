for(let num=50;num<=100;num++){
  let flag =0
for(let i=2;i<num;i++){
    if(num%i==0){
        flag=flag+1
        break
    }
}
if(flag==0)
    console.log(num) 

}


