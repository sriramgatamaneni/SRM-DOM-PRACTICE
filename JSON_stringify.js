//used in API and Database
//stringify() - converts a JavaScript object or value to a JSON string
let student={name:"Sriram",age:21};
//stringify()--Object to JSON conversion
let jsonData=JSON.stringify(student);
console.log(jsonData);
//parse()-Json to object conversion
let obj=JSON.parse(jsonData);
console.log(obj);