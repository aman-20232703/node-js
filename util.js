const util=require('util');
const fs = require("fs");

const text="Hello World";

const text2=util.format("String: %s, Integer: %d, Float: %f, Object: %j",text,25,25.5,{name:"NodeJS"});

console.log(text2);

const obj={name:"Alice",age:30,city:"New York"};

console.log("Object inspection: "+util.inspect(obj,{showHidden:false,depth:null,colors:true}));


const readFilePromise = util.promisify(fs.readFile);
async function run() {
    const data = await readFilePromise("example.txt", "utf8");
    console.log(data);
}

run();
