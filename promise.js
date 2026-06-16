//Promise has three states they are:
//1. Pending
//2. Resolved
//3. Rejected
//having methods like .tghen() and .catch() to handle the result of the promise.

let myPromise = new Promise((resolve,reject)=>{
    let success=true;
    if(success){
        resolve("Promise resolved successfully");
    }else{
        reject("Promise rejected");
    }
});
myPromise.then(result => console.log(result))
.catch(error => console.log(error));