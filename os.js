const os = require('os');
console.log('OS Architecture:',os.arch());
console.log('OS Platform:',os.platform());
// console.log('OS CPU Info:',os.cpus());
console.log('OS Free Memory:',os.freemem());
console.log('OS Total Memory:',os.totalmem());
console.log('OS Home Directory:',os.homedir());
console.log('OS Temporary Directory:',os.tmpdir());
console.log('OS Uptime in Hours:',os.uptime()/ 60 / 60);
console.log('Total Memory (MB):', (os.totalmem() / 1024 / 1024).toFixed(2));
console.log('Free Memory (MB):', (os.freemem() / 1024 / 1024).toFixed(2));
console.log('OS Hostname:',os.hostname());
// console.log('OS networkInterfaces:',os.networkInterfaces());

console.log(os)


