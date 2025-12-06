const {URL} = require('url');

const myurl= new URL('https://www.example.com:8080/path/name?query=string#hash');
console.log(myurl);

console.log('href:',myurl.href);
console.log('origin:',myurl.origin);
console.log('protocol:',myurl.protocol);
console.log('username:',myurl.username);
console.log('password:',myurl.password);
console.log('host:',myurl.host);
console.log('hostname:',myurl.hostname);
console.log('port:',myurl.port);
console.log('pathname:',myurl.pathname);
console.log('search:',myurl.search);
console.log('searchParams:',myurl.searchParams);
console.log('hash:',myurl.hash);
