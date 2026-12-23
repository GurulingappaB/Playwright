    let num = 5
    let result = 1
    if (num == 0)
        return("The number is zero")
    else if (num == 1)
        return("The number is one")
    else if (num > 2)
        for (let i = 2; i <=num; i++) {
        result=result*i;
    }
    console.log("The factorial of the number is: " + result)



