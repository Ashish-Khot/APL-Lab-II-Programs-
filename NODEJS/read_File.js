
const fs=require('fs');

fs.readFile("sample.txt",(err,data)=>{
    if(err){
        console.log("error is occured",err);
    }
    else{
        console.log(data.toString());
    }
})


const info=fs.readFileSync("sample.txt")

console.log(info);
// console.log(info.toString());