// const Buffer=require('buffer');

let buf1=Buffer.from('Aman');
console.log('Buffer 1 in binary form:',buf1);
console.log('Buffer 2 in string form:',buf1.toString());


buf1.write('learning');
console.log('Buffer 1 in binary form:',buf1.toString());

let buf2=Buffer.alloc(5);
buf2.write('Node.js');
console.log('Buffer 2:',buf2.toString());

let buf3=Buffer.concat([buf1,buf2]);
console.log('Concatenated Buffer:',buf3.toString());

let buf4=buf3.slice(0,5);
console.log('Sliced Buffer:',buf4.toString());

console.log('Buffer Length:',buf3.length);

// console.log(Buffer)