//Write a function for given String array concatenate all Elements make it as a String?
function concatenateAllele(str){
    let con =""
    con = str.toString()
    return (con.replaceAll(",",""))
}
let str = ["Guru","Mallu","Lokya"]
console.log(concatenateAllele(str))