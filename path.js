const path = require('path');
// console.log(path);

let mypath="C:\\Users\\lenovo\\Desktop\\SEM-V\\node\\file.txt"
console.log("Extension is: "+path.extname(mypath));

console.log("Directory is: "+path.dirname(mypath));

console.log("Base is: "+path.basename(mypath));

console.log("Parse is: "+JSON.stringify(path.parse(mypath)));

console.log("Join is: "+path.join(__dirname,'node','file.txt'));

console.log("Resolve is: "+path.resolve('node','file.txt'));
