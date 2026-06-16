//sync and wait
//waiting for 2 seconds
//await waits for promise completion
//this is cleaner than .then()
//used in modern node.js

function fetchdata(){
    return new Promise((resolve)=>{
        setTimeout(()=>{
            resolve("Data fetched successfully");
        }, 2000);
    });
}
async function getdata(){
let result=await fetchdata();
console.log(result);
}
getdata();