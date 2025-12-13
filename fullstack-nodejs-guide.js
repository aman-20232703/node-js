// # 📚 COMPLETE FULL STACK WEB DEVELOPMENT SYLLABUS GUIDE
// ## DSC-14: Full Stack Web Development - 2

// > **Course Overview**: 4 Credits (3 Lecture + 1 Practical)  
// > **Total Duration**: 45 Hours (Theory) + 30 Hours (Practical)  
// > **Prerequisites**: DSC-11, Class XII

// ---

// # 🎯 LEARNING OBJECTIVES & OUTCOMES

// ## What You'll Master:
// ✅ **Node.js** - From basics to advanced async programming  
// ✅ **Express Framework** - Build RESTful APIs and web servers  
// ✅ **MongoDB** - NoSQL database integration  
// ✅ **DevOps Tools** - Git, Jenkins, Maven for CI/CD  
// ✅ **Docker** - Containerization and deployment  
// ✅ **Full Stack Project** - End-to-end web application

// ---

// # 📖 UNIT I: INTRODUCTION TO NODE.JS (5 Hours)

// ## 🧠 CORE THEORETICAL CONCEPTS

// ### 1. What is Node.js?
// **Definition**: Node.js is a JavaScript runtime environment built on Chrome's V8 engine that allows JavaScript to run on the server-side.

// **Key Characteristics**:
// - **Asynchronous & Event-Driven**: Non-blocking I/O operations
// - **Single-Threaded**: Uses event loop for concurrency
// - **Cross-Platform**: Runs on Windows, Linux, macOS
// - **NPM Ecosystem**: Largest package registry in the world

// **Why Node.js?**
// - ✅ JavaScript on both frontend and backend
// - ✅ High performance for I/O-intensive applications
// - ✅ Real-time applications (chat, gaming, collaboration tools)
// - ✅ Microservices architecture
// - ✅ Scalable network applications

// ### 2. Node.js Architecture
// ```
// ┌─────────────────────────────┐
// │   JavaScript Application    │
// ├─────────────────────────────┤
// │       Node.js Bindings      │
// ├─────────────────────────────┤
// │    V8 Engine | libuv        │
// └─────────────────────────────┘
// ```

// **Components**:
// - **V8 Engine**: Executes JavaScript code
// - **libuv**: Handles async I/O operations
// - **Event Loop**: Manages callbacks and events

// ---

// ## 💻 PRACTICAL CODING EXAMPLES

// ### 1. BUFFER MODULE

// **Theory**: Buffer handles binary data (images, files, streams) in Node.js. It's a fixed-size chunk of memory allocated outside V8 heap.

// ```javascript
// // ============================================
// // BUFFER - Binary Data Handling
// // ============================================

// const { Buffer } = require('buffer');

// // Creating Buffers
// const buf1 = Buffer.from('Hello Node.js', 'utf8');
// const buf2 = Buffer.alloc(10); // Safe, filled with zeros
// const buf3 = Buffer.allocUnsafe(10); // Fast but contains old data

// // Reading from Buffer
// console.log(buf1.toString()); // Hello Node.js
// console.log(buf1.toString('hex')); // Hexadecimal representation
// console.log(buf1.length); // 13 bytes

// // Writing to Buffer
// const buf4 = Buffer.alloc(20);
// buf4.write('Node.js', 0, 'utf8');
// console.log(buf4.toString());

// // Buffer Operations
// const buf5 = Buffer.from('Hello');
// const buf6 = Buffer.from(' World');
// const combined = Buffer.concat([buf5, buf6]);
// console.log(combined.toString()); // Hello World

// // Converting between Buffer and JSON
// const jsonBuf = Buffer.from('{"name":"John"}');
// const obj = JSON.parse(jsonBuf.toString());
// console.log(obj.name); // John

// // EXAM TIP: Remember buffer methods and when to use alloc vs allocUnsafe
// ```

// ### 2. FILE SYSTEM (FS) MODULE

// **Theory**: FS module provides file I/O operations. Operations can be synchronous (blocking) or asynchronous (non-blocking).

// ```javascript
// // ============================================
// // FILE SYSTEM MODULE
// // ============================================

// const fs = require('fs');
// const path = require('path');

// // --- SYNCHRONOUS OPERATIONS (Blocking) ---
// // Use only when necessary (startup scripts, config loading)

// try {
//   // Read file
//   const data = fs.readFileSync('input.txt', 'utf8');
//   console.log('File Content:', data);
  
//   // Write file
//   fs.writeFileSync('output.txt', 'Hello from Node.js!');
  
//   // Append to file
//   fs.appendFileSync('output.txt', '\nNew line added');
  
//   // Check if file exists
//   if (fs.existsSync('output.txt')) {
//     console.log('File exists');
//   }
  
//   // Get file stats
//   const stats = fs.statSync('output.txt');
//   console.log('File size:', stats.size);
//   console.log('Is directory:', stats.isDirectory());
//   console.log('Created:', stats.birthtime);
  
// } catch (error) {
//   console.error('Error:', error.message);
// }

// // --- ASYNCHRONOUS OPERATIONS (Recommended) ---

// // Read file
// fs.readFile('input.txt', 'utf8', (err, data) => {
//   if (err) {
//     console.error('Read error:', err);
//     return;
//   }
//   console.log('Async read:', data);
// });

// // Write file
// fs.writeFile('async-output.txt', 'Async content', (err) => {
//   if (err) {
//     console.error('Write error:', err);
//     return;
//   }
//   console.log('File written successfully');
// });

// // Append to file
// fs.appendFile('async-output.txt', '\nAppended line', (err) => {
//   if (err) console.error(err);
// });

// // Delete file
// fs.unlink('fileToDelete.txt', (err) => {
//   if (err && err.code !== 'ENOENT') {
//     console.error('Delete error:', err);
//     return;
//   }
//   console.log('File deleted');
// });

// // Rename file
// fs.rename('oldName.txt', 'newName.txt', (err) => {
//   if (err) console.error(err);
// });

// // --- PROMISE-BASED OPERATIONS (Modern Approach) ---

// const fsPromises = require('fs').promises;

// async function fileOperations() {
//   try {
//     // Read
//     const data = await fsPromises.readFile('input.txt', 'utf8');
//     console.log('Promise read:', data);
    
//     // Write
//     await fsPromises.writeFile('promise-output.txt', 'Promise content');
    
//     // Append
//     await fsPromises.appendFile('promise-output.txt', '\nMore content');
    
//     // Rename
//     await fsPromises.rename('old.txt', 'new.txt');
    
//     // Delete
//     await fsPromises.unlink('tempFile.txt');
    
//     // Get stats
//     const stats = await fsPromises.stat('output.txt');
//     console.log('File size:', stats.size);
    
//   } catch (error) {
//     console.error('Error:', error.message);
//   }
// }

// // --- DIRECTORY OPERATIONS ---

// // Create directory
// fs.mkdir('newFolder', { recursive: true }, (err) => {
//   if (err) console.error(err);
//   console.log('Directory created');
// });

// // Read directory
// fs.readdir('./', (err, files) => {
//   if (err) {
//     console.error(err);
//     return;
//   }
//   console.log('Files in directory:', files);
// });

// // Remove directory
// fs.rmdir('emptyFolder', (err) => {
//   if (err) console.error(err);
// });

// // Watch file for changes
// fs.watch('watched-file.txt', (eventType, filename) => {
//   console.log(`File ${filename} changed: ${eventType}`);
// });

// // EXAM TIP: Know differences between sync/async, when to use each
// ```

// ### 3. HTTP MODULE

// **Theory**: HTTP module creates web servers and makes HTTP requests without external dependencies.

// ```javascript
// // ============================================
// // HTTP MODULE - Creating Web Servers
// // ============================================

// const http = require('http');
// const url = require('url');

// // Create basic server
// const server = http.createServer((req, res) => {
//   // Parse URL
//   const parsedUrl = url.parse(req.url, true);
//   const pathname = parsedUrl.pathname;
//   const query = parsedUrl.query;
  
//   console.log(`${req.method} ${pathname}`);
  
//   // Set CORS headers
//   res.setHeader('Access-Control-Allow-Origin', '*');
  
//   // Routing
//   if (pathname === '/' && req.method === 'GET') {
//     res.statusCode = 200;
//     res.setHeader('Content-Type', 'text/html');
//     res.end('<h1>Home Page</h1><p>Welcome to Node.js Server</p>');
    
//   } else if (pathname === '/about' && req.method === 'GET') {
//     res.statusCode = 200;
//     res.setHeader('Content-Type', 'text/html');
//     res.end('<h1>About Page</h1>');
    
//   } else if (pathname === '/api/users' && req.method === 'GET') {
//     res.statusCode = 200;
//     res.setHeader('Content-Type', 'application/json');
//     const users = [
//       { id: 1, name: 'John Doe', email: 'john@example.com' },
//       { id: 2, name: 'Jane Smith', email: 'jane@example.com' }
//     ];
//     res.end(JSON.stringify(users));
    
//   } else if (pathname === '/api/user' && req.method === 'POST') {
//     let body = '';
    
//     // Collect data chunks
//     req.on('data', chunk => {
//       body += chunk.toString();
//     });
    
//     // Process complete data
//     req.on('end', () => {
//       try {
//         const userData = JSON.parse(body);
//         res.statusCode = 201;
//         res.setHeader('Content-Type', 'application/json');
//         res.end(JSON.stringify({
//           message: 'User created',
//           user: userData
//         }));
//       } catch (error) {
//         res.statusCode = 400;
//         res.end(JSON.stringify({ error: 'Invalid JSON' }));
//       }
//     });
    
//   } else if (pathname === '/api/search' && req.method === 'GET') {
//     // Handle query parameters
//     res.statusCode = 200;
//     res.setHeader('Content-Type', 'application/json');
//     res.end(JSON.stringify({
//       query: query.q,
//       page: query.page || 1,
//       limit: query.limit || 10
//     }));
    
//   } else {
//     // 404 Not Found
//     res.statusCode = 404;
//     res.setHeader('Content-Type', 'application/json');
//     res.end(JSON.stringify({ error: 'Route not found' }));
//   }
// });

// // Error handling
// server.on('error', (err) => {
//   console.error('Server error:', err);
// });

// // Start server
// const PORT = 3000;
// server.listen(PORT, () => {
//   console.log(`Server running at http://localhost:${PORT}/`);
// });

// // Making HTTP Requests
// const options = {
//   hostname: 'jsonplaceholder.typicode.com',
//   port: 443,
//   path: '/posts/1',
//   method: 'GET',
//   headers: {
//     'Content-Type': 'application/json'
//   }
// };

// const https = require('https');
// const request = https.request(options, (response) => {
//   let data = '';
  
//   response.on('data', (chunk) => {
//     data += chunk;
//   });
  
//   response.on('end', () => {
//     console.log('Response:', JSON.parse(data));
//   });
// });

// request.on('error', (error) => {
//   console.error('Request error:', error);
// });

// request.end();

// // EXAM TIP: Understand request/response cycle, routing, status codes
// ```

// ### 4. OS MODULE

// **Theory**: OS module provides operating system-related utility methods and properties.

// ```javascript
// // ============================================
// // OS MODULE - System Information
// // ============================================

// const os = require('os');

// console.log('=== SYSTEM INFORMATION ===');

// // Platform info
// console.log('Platform:', os.platform()); // win32, linux, darwin
// console.log('OS Type:', os.type()); // Windows_NT, Linux, Darwin
// console.log('OS Release:', os.release());
// console.log('Architecture:', os.arch()); // x64, arm, arm64

// // CPU info
// console.log('\n=== CPU INFORMATION ===');
// console.log('CPU Count:', os.cpus().length);
// console.log('CPU Model:', os.cpus()[0].model);
// console.log('CPU Speed:', os.cpus()[0].speed, 'MHz');

// // Memory info
// console.log('\n=== MEMORY INFORMATION ===');
// const totalMem = os.totalmem();
// const freeMem = os.freemem();
// const usedMem = totalMem - freeMem;

// console.log('Total Memory:', (totalMem / 1024 / 1024 / 1024).toFixed(2), 'GB');
// console.log('Free Memory:', (freeMem / 1024 / 1024 / 1024).toFixed(2), 'GB');
// console.log('Used Memory:', (usedMem / 1024 / 1024 / 1024).toFixed(2), 'GB');
// console.log('Memory Usage:', ((usedMem / totalMem) * 100).toFixed(2), '%');

// // System uptime
// console.log('\n=== UPTIME ===');
// const uptime = os.uptime();
// const hours = Math.floor(uptime / 3600);
// const minutes = Math.floor((uptime % 3600) / 60);
// console.log(`System Uptime: ${hours}h ${minutes}m`);

// // User info
// console.log('\n=== USER INFORMATION ===');
// console.log('Username:', os.userInfo().username);
// console.log('Home Directory:', os.homedir());
// console.log('Hostname:', os.hostname());

// // Directories
// console.log('\n=== DIRECTORIES ===');
// console.log('Temp Directory:', os.tmpdir());

// // Network interfaces
// console.log('\n=== NETWORK INTERFACES ===');
// const networkInterfaces = os.networkInterfaces();
// Object.keys(networkInterfaces).forEach(interfaceName => {
//   console.log(`\n${interfaceName}:`);
//   networkInterfaces[interfaceName].forEach(net => {
//     if (net.family === 'IPv4') {
//       console.log(`  IPv4: ${net.address}`);
//     }
//   });
// });

// // End of Line character
// console.log('\nEOL Character:', JSON.stringify(os.EOL));

// // EXAM TIP: Know how to get system stats, memory usage, CPU info
// ```

// ### 5. PATH MODULE

// **Theory**: Path module provides utilities for working with file and directory paths across different operating systems.

// ```javascript
// // ============================================
// // PATH MODULE - File Path Operations
// // ============================================

// const path = require('path');

// const filePath = '/users/john/documents/project/index.js';

// console.log('=== PATH PARSING ===');
// console.log('Directory:', path.dirname(filePath));
// // Output: /users/john/documents/project

// console.log('Filename:', path.basename(filePath));
// // Output: index.js

// console.log('Extension:', path.extname(filePath));
// // Output: .js

// console.log('Filename without extension:', path.basename(filePath, '.js'));
// // Output: index

// // Parse path into object
// const parsed = path.parse(filePath);
// console.log('\nParsed Path:', parsed);
// // {
// //   root: '/',
// //   dir: '/users/john/documents/project',
// //   base: 'index.js',
// //   ext: '.js',
// //   name: 'index'
// // }

// // Format path from object
// const formatted = path.format({
//   root: '/',
//   dir: '/users/john',
//   base: 'file.txt'
// });
// console.log('\nFormatted Path:', formatted);
// // Output: /users/john/file.txt

// console.log('\n=== PATH JOINING & RESOLVING ===');

// // Join paths (cross-platform)
// const joined = path.join('/users', 'john', 'documents', 'file.txt');
// console.log('Joined Path:', joined);
// // Output: /users/john/documents/file.txt

// // Join with relative paths
// const joined2 = path.join('/users', 'john', '..', 'jane', 'documents');
// console.log('Joined with ..:', joined2);
// // Output: /users/jane/documents

// // Resolve to absolute path
// const absolute = path.resolve('documents', 'file.txt');
// console.log('Absolute Path:', absolute);
// // Output: /current/working/directory/documents/file.txt

// // Multiple resolve arguments
// const resolved = path.resolve('/foo', '/bar', 'baz');
// console.log('Resolved:', resolved);
// // Output: /bar/baz (last absolute path wins)

// console.log('\n=== PATH NORMALIZATION ===');

// // Normalize path (removes .., ., //)
// const messy = '/users/john/../jane/./documents//file.txt';
// const normalized = path.normalize(messy);
// console.log('Normalized:', normalized);
// // Output: /users/jane/documents/file.txt

// console.log('\n=== PATH CHECKS ===');

// // Check if path is absolute
// console.log('Is Absolute (/users):', path.isAbsolute('/users/john'));
// // Output: true

// console.log('Is Absolute (documents):', path.isAbsolute('documents'));
// // Output: false

// console.log('\n=== RELATIVE PATH ===');

// // Get relative path from one location to another
// const from = '/users/john/documents';
// const to = '/users/jane/pictures';
// const relative = path.relative(from, to);
// console.log('Relative Path:', relative);
// // Output: ../../jane/pictures

// console.log('\n=== PATH SEPARATORS ===');
// console.log('Path Separator:', path.sep); // / on Unix, \ on Windows
// console.log('Path Delimiter:', path.delimiter); // : on Unix, ; on Windows

// // Platform-specific paths
// console.log('\nPOSIX paths:', path.posix.join('users', 'john'));
// console.log('Windows paths:', path.win32.join('users', 'john'));

// // EXAM TIP: Know join vs resolve, normalize usage, cross-platform handling
// ```

// ### 6. UTIL MODULE

// **Theory**: Util module provides utility functions for debugging, type checking, and function conversion.

// ```javascript
// // ============================================
// // UTIL MODULE - Utility Functions
// // ============================================

// const util = require('util');
// const fs = require('fs');

// console.log('=== PROMISIFY ===');

// // Convert callback-based function to promise
// const readFilePromise = util.promisify(fs.readFile);
// const writeFilePromise = util.promisify(fs.writeFile);

// // Use with async/await
// async function fileOps() {
//   try {
//     const data = await readFilePromise('input.txt', 'utf8');
//     console.log('File content:', data);
    
//     await writeFilePromise('output.txt', 'New content');
//     console.log('File written');
//   } catch (error) {
//     console.error('Error:', error.message);
//   }
// }

// console.log('\n=== FORMATTING ===');

// // String formatting (like printf)
// const formatted = util.format('Hello %s, you are %d years old', 'John', 25);
// console.log(formatted);
// // Output: Hello John, you are 25 years old

// const formatted2 = util.format('Object: %j', { name: 'John', age: 30 });
// console.log(formatted2);
// // Output: Object: {"name":"John","age":30}

// console.log('\n=== INSPECTING OBJECTS ===');

// const complexObj = {
//   name: 'John',
//   age: 30,
//   address: {
//     city: 'New York',
//     country: 'USA',
//     coordinates: {
//       lat: 40.7128,
//       lng: -74.0060
//     }
//   },
//   hobbies: ['reading', 'coding', 'gaming']
// };

// // Inspect with custom options
// console.log(util.inspect(complexObj, {
//   depth: null,        // Show all levels
//   colors: true,       // Add colors
//   compact: false,     // Multiline format
//   showHidden: false
// }));

// console.log('\n=== TYPE CHECKING ===');

// console.log('Is Array:', util.types.isArray([1, 2, 3])); // true
// console.log('Is Date:', util.types.isDate(new Date())); // true
// console.log('Is Promise:', util.types.isPromise(Promise.resolve())); // true
// console.log('Is RegExp:', util.types.isRegExp(/abc/)); // true
// console.log('Is Map:', util.types.isMap(new Map())); // true
// console.log('Is Set:', util.types.isSet(new Set())); // true

// console.log('\n=== DEPRECATION ===');

// // Mark functions as deprecated
// const oldFunction = util.deprecate(
//   function() {
//     console.log('This is old code');
//   },
//   'oldFunction() is deprecated. Use newFunction() instead.',
//   'DEP0001' // Deprecation code
// );

// // When called, shows warning
// // oldFunction();

// console.log('\n=== CALLBACKIFY ===');

// // Convert async function to callback style
// async function asyncFunc(x, y) {
//   return x + y;
// }

// const callbackFunc = util.callbackify(asyncFunc);
// callbackFunc(5, 3, (err, result) => {
//   if (err) throw err;
//   console.log('Result:', result); // 8
// });

// console.log('\n=== TEXT ENCODING/DECODING ===');

// const encoder = new util.TextEncoder();
// const decoder = new util.TextDecoder();

// const encoded = encoder.encode('Hello Node.js');
// console.log('Encoded:', encoded); // Uint8Array

// const decoded = decoder.decode(encoded);
// console.log('Decoded:', decoded); // Hello Node.js

// // EXAM TIP: Know promisify, util.format, util.inspect, type checking
// ```

// ### 7. URL MODULE

// **Theory**: URL module provides utilities for URL resolution and parsing.

// ```javascript
// // ============================================
// // URL MODULE - URL Parsing & Manipulation
// // ============================================

// const url = require('url');

// const myUrl = 'https://www.example.com:8080/path/page?name=John&age=30&city=NYC#section';

// console.log('=== LEGACY API (url.parse) ===');

// // Parse URL (old way)
// const parsed = url.parse(myUrl, true); // true parses query string

// console.log('Protocol:', parsed.protocol);     // https:
// console.log('Host:', parsed.host);             // www.example.com:8080
// console.log('Hostname:', parsed.hostname);     // www.example.com
// console.log('Port:', parsed.port);             // 8080
// console.log('Pathname:', parsed.pathname);     // /path/page
// console.log('Search:', parsed.search);         // ?name=John&age=30&city=NYC
// console.log('Query:', parsed.query);           // { name: 'John', age: '30', city: 'NYC' }
// console.log('Hash:', parsed.hash);             // #section

// // Format URL
// const urlObj = {
//   protocol: 'https',
//   hostname: 'www.example.com',
//   port: 8080,
//   pathname: '/api/users',
//   query: { id: 123, active: true }
// };

// const formatted = url.format(urlObj);
// console.log('\nFormatted URL:', formatted);
// // https://www.example.com:8080/api/users?id=123&active=true

// console.log('\n=== WHATWG URL API (Modern) ===');

// // Modern URL API
// const myURL = new URL(myUrl);

// console.log('Origin:', myURL.origin);          // https://www.example.com:8080
// console.log('Protocol:', myURL.protocol);      // https:
// console.log('Host:', myURL.host);              // www.example.com:8080
// console.log('Hostname:', myURL.hostname);      // www.example.com
// console.log('Port:', myURL.port);              // 8080
// console.log('Pathname:', myURL.pathname);      // /path/page
// console.log('Search:', myURL.search);          // ?name=John&age=30&city=NYC
// console.log('Hash:', myURL.hash);              // #section

// // Working with search parameters
// console.log('\n=== URLSearchParams ===');

// const params = myURL.searchParams;

// // Get parameter
// console.log('Name:', params.get('name'));      // John
// console.log('Age:', params.get('age'));        // 30

// // Check if parameter exists
// console.log('Has email?', params.has('email')); // false

// // Get all values
// console.log('All params:', params.toString()); // name=John&age=30&city=NYC

// // Iterate over parameters
// for (const [key, value] of params) {
//   console.log(`${key}: ${value}`);
// }

// // Modify parameters
// params.append('country', 'USA');
// params.set('age', '31');
// params.delete('city');

// console.log('Modified URL:', myURL.href);

// // Create URLSearchParams from object
// const newParams = new URLSearchParams({
//   search: 'node.js',
//   category: 'programming',
//   sort: 'recent'
// });
// console.log('Query string:', newParams.toString());

// console.log('\n=== URL RESOLUTION ===');

// // Resolve relative URLs
// const baseURL = new URL('https://example.com/path/');
// const relativeURL = new URL('page.html', baseURL);
// console.log('Resolved:', relativeURL.href);
// // https://example.com/path/page.html

// const relativeURL2 = new URL('../other/file.html', baseURL);
// console.log('Resolved with ..:', relativeURL2.href);
// // https://example.com/other/file.html

// console.log('\n=== USERNAME & PASSWORD ===');

// const authURL = new URL('https://user:pass@example.com/path');
// console.log('Username:', authURL.username);    // user
// console.log('Password:', authURL.password);    // pass

// // Modify auth
// authURL.username = 'newuser';
// authURL.password = 'newpass';
// console.log('Updated:', authURL.href);

// // EXAM TIP: Know WHATWG URL API, URLSearchParams methods, URL parsing
// ```

// ---

// ## 📚 NODE.JS MODULES

// ### Theory: Module System

// **CommonJS Modules**: Node.js uses CommonJS module system.

// ```javascript
// // ============================================
// // MODULE SYSTEM
// // ============================================

// // --- CREATING MODULES ---

// // math.js (custom module)
// const add = (a, b) => a + b;
// const subtract = (a, b) => a - b;
// const multiply = (a, b) => a * b;
// const divide = (a, b) => a / b;

// // Export multiple functions
// module.exports = {
//   add,
//   subtract,
//   multiply,
//   divide
// };

// // Alternative export syntax
// // exports.add = add;
// // exports.subtract = subtract;

// // --- IMPORTING MODULES ---

// // app.js
// const math = require('./math'); // Import custom module
// console.log(math.add(5, 3)); // 8

// // Destructuring
// const { add, multiply } = require('./math');
// console.log(add(5, 3)); // 8
// console.log(multiply(4, 2)); // 8

// // --- TYPES OF MODULES ---

// // 1. Core Modules (built-in)
// const fs = require('fs');
// const http = require('http');
// const path = require('path');

// // 2. Local Modules (your files)
// const myModule = require('./myModule');
// const utils = require('./utils/helpers');

// // 3. Third-party Modules (npm packages)
// const express = require('express');
// const mongoose = require('mongoose');

// // --- MODULE CACHING ---
// // Modules are cached after first require()
// const mod1 = require('./myModule');
// const mod2 = require('./myModule'); // Uses cached version
// console.log(mod1 === mod2); // true

// // --- MODULE WRAPPER ---
// // Node.js wraps every module in this function:
// (function(exports, require, module, __filename, __dirname) {
//   // Your module code here
// });

// // Access these variables in any module
// console.log(__filename);  // Full file path
// console.log(__dirname);   // Directory path

// // EXAM TIP: Understand module.exports vs exports, module caching
// ```

// ---

// ## 📦 NODE PACKAGE MANAGER (NPM)

// ### Theory: NPM Basics

// **NPM** is the package manager for Node.js, providing:
// - Package installation and management
// - Dependency resolution
// - Version control
// - Script running

// ```javascript
// // ============================================
// // NPM COMMANDS & USAGE
// // ============================================

// /*
// === ESSENTIAL NPM COMMANDS ===

// 1. INITIALIZATION
//    npm init              // Interactive setup
//    npm init -y           // Skip questions (use defaults)

// 2. PACKAGE INSTALLATION
   
//    LOCAL PACKAGES (project-specific):
//    npm install express          // Latest version
//    npm install express@4.18.0   // Specific version
//    npm install express --save   // Save to dependencies (default)
//    npm install jest --save-dev  // Save to devDependencies
//    npm install                  // Install all dependencies from package.json
   
//    GLOBAL PACKAGES (system-wide):
//    npm install -g nodemon       // Install globally
//    npm install -g npm@latest    // Update npm itself

// 3. PACKAGE UNINSTALLATION
//    npm uninstall express        // Remove package
//    npm uninstall -g nodemon     // Remove global package

// 4. PACKAGE INFORMATION
//    npm list                     // List installed packages
//    npm list -g                  // List global packages
//    npm list --depth=0           // Top-level packages only
//    npm outdated                 // Check for updates
//    npm view express             // Package details

// 5. PACKAGE UPDATES
//    npm update                   // Update all packages
//    npm update express           // Update specific package

// 6. SCRIPTS
//    npm run start                // Run start script
//    npm test                     // Run test script
//    npm run build                // Run build script

// 7. CACHE
//    npm cache clean --force      // Clear cache
// */

// // ============================================
// // PACKAGE.JSON STRUCTURE
// // ============================================

// /*
// {
//   "name": "my-app",
//   "version": "1.0.0",
//   "description": "Full stack application",
//   "main": "index.js",
//   "scripts": {
//     "start": "node index.js",
//     "dev": "nodemon index.js",
//     "test": "jest"
//   },
//   "keywords": ["node", "express", "mongodb"],
//   "author": "Your Name",
//   "license": "MIT",
//   "dependencies": {
//     "express": "^4.18.0",
//     "mongoose": "^7.0.0"
//   },
//   "devDependencies": {
//     "nodemon": "^2.0.0",
//     "jest": "^29.0.0"
//   }
// }
// */

// // VERSION SYNTAX
// // ^4.18.0  - Compatible with 4.x.x (minor & patch updates)
// // ~4.18.0  - Compatible with 4.18.x (patch updates only)
// // 4.18.0   - Exact version
// // *        - Latest version
// // >=4.18.0 - Greater than or equal to

// // EXAM TIP: Know package.json structure, local vs global, version syntax
// ```

// ---

// ## 🎓 EXAM PREPARATION - UNIT I

// ### Important Concepts to Remember:

// 1. **Node.js Architecture**: V8 engine, libuv, event loop
// 2. **Buffer**: Binary data handling, alloc vs allocUnsafe
// 3. **File System**: Sync vs Async vs Promise-based operations
// 4. **HTTP Server**: Creating servers, routing, request/response handling
// 5. **Module System**: require(), module.exports, types of modules
// 6. **NPM**: Local vs global packages, package.json, version syntax

// ### Common Exam Questions:

// **Q1**: What is Node.js and why is it used?
// **A**: Node.js is a JavaScript runtime built on Chrome's V8 engine. Used for: fast I/O operations, real-time applications, microservices, unified language (JS) for frontend and backend.

// **Q2**: Difference between synchronous and asynchronous file operations?
// **A**: Synchronous blocks execution until complete (blocking), asynchronous allows other code to run (non-blocking, uses callbacks/promises).

// **Q3**: How to create a basic HTTP server?
// **A**: Use http.createServer(), handle request/response, call server.listen(port).

// **Q4**: What is npm and its purpose?
// **A**: Node Package Manager - manages dependencies, installs packages, runs scripts.

// **Q5**: Difference between local and global packages?
// **A**: Local: installed in project's node_modules, used in specific project. Global: installed system-wide, accessible from anywhere (CLI tools).

// ### Practice Exercises:

// 1. Create a file server that reads and serves HTML files
// 2. Build a simple REST API with HTTP module
// 3. Write a module for mathematical operations
// 4. Create a utility to get system information
// 5. Parse URLs and extract query parameters

// ---

// # 📖 UNIT II: ADVANCED NODE.JS (10 Hours)

// ## 🧠 CORE THEORETICAL CONCEPTS

// ### 1. Express Framework

// **Definition**: Express is a minimal and flexible Node.js web application framework providing robust features for web and mobile applications.

// **Key Features**:
// - ✅ Routing system
// - ✅ Middleware support
// - ✅ Template engines
// - ✅ Error handling
// - ✅ HTTP utility methods
// - ✅ Content negotiation

// **Why Express over raw HTTP?**
// - Simplified routing
// - Middleware ecosystem
// - Better code organization
// - Built-in utilities
// - Large community support

// ### 2. Middleware

// **Definition**: Functions that have access to request (req), response (res), and next middleware function in the application's request-response cycle.

// **Types of Middleware**:
// 1. **Application-level**: Bound to app object
// 2. **Router-level**: Bound to router object
// 3. **Error-handling**: Has 4 parameters (err, req, res, next)
// 4. **Built-in**: Provided by Express
// 5. **Third-party**: External packages

// ### 3. Asynchronous Programming

// **Call Stack**: LIFO data structure storing function execution contexts

// **Event Loop**: Mechanism that handles async operations
// ```
// ┌───────────────────────────┐
// │        Call Stack         │
// └───────────────────────────┘
// ┌───────────────────────────┐
// │      Web APIs/Node APIs   │
// └───────────────────────────┘
// ┌───────────────────────────┐
// │      Callback Queue       │
// └───────────────────────────┘
// ```

// **Event Loop Phases**:
// 1. Timers: setTimeout(), setInterval()
// 2. I/O callbacks
// 3. Idle, prepare
// 4. Poll: retrieve new I/O events
// 5. Check: setImmediate()
// 6. Close callbacks

// ---

// ## 💻 EXPRESS FRAMEWORK - COMPLETE IMPLEMENTATION

// ```javascript
// // ============================================
// // EXPRESS FRAMEWORK - COMPLETE GUIDE
// // ============================================

// const express = require('express');
// const app = express();

// // ============================================
// // 1. BUILT-IN MIDDLEWARE
// // ============================================

// // Parse JSON bodies
// app.use(express.json());

// // Parse URL-encoded data (form data)
// app.use(express.urlencoded({ extended: true }));

// // Serve static files (CSS, JS, images, etc.)
// app.use(express.static('public'));
// // Files in 'public' folder accessible at /filename.ext

// // ============================================
// // 2. CUSTOM MIDDLEWARE
// // ============================================

// // Logger middleware
// app.use((req, res, next) => {
//   console.log(`[${new Date().toISOString()}] ${req.method} ${req.url}`);
//   console.log('Query:', req.query);
//   console.log('Body:', req.body);
//   next(); // MUST call next() to pass control
// });

// // Request timestamp
// app.use((req, res, next) => {
//   req.requestTime = new Date().toISOString();
//   next();
// });

// // Authentication middleware
// const authenticate = (req, res, next) => {
//   const token = req.headers.authorization;
  
//   if (!token) {
//     return res.status(401).json({ error: 'No token provided' });
//   }
  
//   // Verify token (simplified)
//   if (token === 'Bearer valid-token-123') {
//     req.user = {
//       id: 1,
//       username: 'john_doe',
//       email: 'john@example.com',
//       role: 'admin'
//     };
//     next();
//   } else {
//     res.status(401).json({ error: 'Invalid token' });
//   }
// };

// // Authorization middleware
// const authorize = (...roles) => {
//   return (req, res, next) => {
//     if (!req.user) {
//       return res.status(401).json({ error: 'Not authenticated' });
//     }
    
//     if (roles.includes(req.user.role)) {
//       next();
//     } else {
//       res.status(403).json({ error: 'Insufficient permissions' });
//     }
//   };
// };

// // Validation middleware
// const validateUser = (req, res, next) => {
//   const { username, email, password } = req.body;
  
//   if (!username || username.length < 3) {
//     return res.status(400).json({ error: 'Invalid username' });
//   }
  
//   if (!email || !email.includes('@')) {
//     return res.status(400).json({ error: 'Invalid email' });
//   }
  
//   if (!password || password.length < 6) {
//     return res.status(400).json({ error: 'Password too short' });
//   }
  
//   next();
// };

// // ============================================
// // 3. ROUTING - BASIC ROUTES
// // ============================================

// // GET - Retrieve data
// app.get('/', (req, res) => {
//   res.send('<h1>Welcome to Express Server</h1>');
// });

// app.get('/about', (req, res) => {
//   res.send('<h1>About Page</h1><p>Express.js Application</p>');
// });

// // JSON response
// app.get('/api/status', (req, res) => {
//   res.json({
//     status: 'active',
//     uptime: process.uptime(),
//     timestamp: new Date().toISOString()
//   });
// });

// // ============================================
// // 4. ROUTE PARAMETERS
// // ============================================

// // Single parameter
// app.get('/users/:id', (req, res) => {
//   const userId = req.params.id;
  
//   // Simulate database query
//   const user = {
//     id: userId,
//     name: 'John Doe',
//     email: 'john@example.com'
//   };
  
//   res.json(user);
// });

// // Multiple parameters
// app.get('/posts/:year/:month/:day', (req, res) => {
//   const { year, month, day } = req.params;
  
//   res.json({
//     message: 'Posts filtered by date',
//     date: `${year}-${month}-${day}`,
//     posts: []
//   });
// });

// // Optional parameters with regex
// app.get('/products/:id([0-9]+)', (req, res) => {
//   res.json({
//     message: 'Product ID must be numeric',
//     id: req.params.id
//   });
// });

// // ============================================
// // 5. QUERY PARAMETERS
// // ============================================

// // URL: /search?q=node&page=1&limit=10
// app.get('/search', (req, res) => {
//   const { q, page = 1, limit = 10, sort = 'recent' } = req.query;
  
//   res.json({
//     query: q,
//     page: parseInt(page),
//     limit: parseInt(limit),
//     sort,
//     results: []
//   });
// });

// // ============================================
// // 6. POST REQUESTS - Creating Resources
// // ============================================

// app.post('/api/users', validateUser, (req, res) => {
//   const userData = req.body;
  
//   // Simulate saving to database
//   const newUser = {
//     id: Date.now(),
//     ...userData,
//     createdAt: new Date().toISOString()
//   };
  
//   res.status(201).json({
//     message: 'User created successfully',
//     user: newUser
//   });
// });

// app.post('/api/login', (req, res) => {
//   const { username, password } = req.body;
  
//   // Simulate authentication
//   if (username === 'admin' && password === 'password123') {
//     res.json({
//       success: true,
//       token: 'generated-jwt-token-here',
//       user: { id: 1, username: 'admin' }
//     });
//   } else {
//     res.status(401).json({
//       success: false,
//       error: 'Invalid credentials'
//     });
//   }
// });

// // ============================================
// // 7. PUT/PATCH - Update Resources
// // ============================================

// // PUT - Full update
// app.put('/api/users/:id', authenticate, (req, res) => {
//   const userId = req.params.id;
//   const updates = req.body;
  
//   res.json({
//     message: 'User updated',
//     id: userId,
//     updatedData: updates,
//     updatedAt: new Date().toISOString()
//   });
// });

// // PATCH - Partial update
// app.patch('/api/users/:id/email', authenticate, (req, res) => {
//   const userId = req.params.id;
//   const { email } = req.body;
  
//   res.json({
//     message: 'Email updated',
//     id: userId,
//     newEmail: email
//   });
// });

// // ============================================
// // 8. DELETE - Remove Resources
// // ============================================

// app.delete('/api/users/:id', authenticate, authorize('admin'), (req, res) => {
//   const userId = req.params.id;
  
//   res.json({
//     message: 'User deleted successfully',
//     id: userId,
//     deletedAt: new Date().toISOString()
//   });
// });

// // ============================================
// // 9. ROUTER - Modular Routes
// // ============================================

// const apiRouter = express.Router();

// // Middleware for this router only
// apiRouter.use((req, res, next) => {
//   console.log('API Route accessed');
//   next();
// });

// // Router routes
// apiRouter.get('/', (req, res) => {
//   res.json({ message: 'API Home' });
// });

// apiRouter.get('/products', (req, res) => {
//   res.json([
//     { id: 1, name: 'Product 1', price: 99.99 },
//     { id: 2, name: 'Product 2', price: 149.99 }
//   ]);
// });

// apiRouter.post('/products', authenticate, (req, res) => {
//   const product = req.body;
//   res.status(201).json({
//     message: 'Product created',
//     product: { id: Date.now(), ...product }
//   });
// });

// // Mount router
// app.use('/api/v1', apiRouter);

// // ============================================
// // 10. PROTECTED ROUTES
// // ============================================

// app.get('/dashboard', authenticate, (req, res) => {
//   res.json({
//     message: 'Welcome to your dashboard',
//     user: req.user,
//     requestTime: req.requestTime
//   });
// });

// app.get('/admin', authenticate, authorize('admin'), (req, res) => {
//   res.json({
//     message: 'Admin panel',
//     user: req.user,
//     permissions: ['read', 'write', 'delete']
//   });
// });

// // ============================================
// // 11. REQUEST & RESPONSE OBJECTS
// // ============================================

// app.get('/demo-request', (req, res) => {
//   // Request object properties
//   const requestInfo = {
//     method: req.method,
//     url: req.url,
//     path: req.path,
//     baseUrl: req.baseUrl,
//     originalUrl: req.originalUrl,
//     params: req.params,
//     query: req.query,
//     body: req.body,
//     headers: req.headers,
//     ip: req.ip,
//     hostname: req.hostname,
//     protocol: req.protocol,
//     secure: req.secure,
//     xhr: req.xhr, // AJAX request?
//     cookies: req.cookies
//   };
  
//   res.json(requestInfo);
// });

// app.get('/demo-response', (req, res) => {
//   // Response methods
  
//   // Set status
//   res.status(200);
  
//   // Set headers
//   res.set('X-Custom-Header', 'Value');
//   res.set({
//     'X-Another-Header': 'Another Value',
//     'Content-Type': 'application/json'
//   });
  
//   // Set cookies
//   res.cookie('user_id', '123', {
//     maxAge: 900000,
//     httpOnly: true,
//     secure: true
//   });
  
//   // Send response
//   res.json({
//     message: 'Response methods demo',
//     timestamp: new Date()
//   });
// });

// // Other response methods
// app.get('/redirect-demo', (req, res) => {
//   res.redirect('/about');
// });

// app.get('/download-demo', (req, res) => {
//   res.download('./files/document.pdf');
// });

// app.get('/file-demo', (req, res) => {
//   res.sendFile(__dirname + '/public/index.html');
// });

// // ============================================
// // 12. CHAINING ROUTE HANDLERS
// // ============================================

// app.route('/book')
//   .get((req, res) => {
//     res.json({ message: 'Get books' });
//   })
//   .post((req, res) => {
//     res.json({ message: 'Add book' });
//   })
//   .put((req, res) => {
//     res.json({ message: 'Update book' });
//   })
//   .delete((req, res) => {
//     res.json({ message: 'Delete book' });
//   });

// // ============================================
// // 13. ERROR HANDLING
// // ============================================

// // Async error handling wrapper
// const asyncHandler = (fn) => (req, res, next) => {
//   Promise.resolve(fn(req, res, next)).catch(next);
// };

// // Async route with error handling
// app.get('/async-data', asyncHandler(async (req, res) => {
//   // Simulate async operation
//   const data = await new Promise((resolve, reject) => {
//     setTimeout(() => {
//       // reject(new Error('Database error')); // Uncomment to test error
//       resolve({ message: 'Async data loaded' });
//     }, 1000);
//   });
  
//   res.json(data);
// }));

// // 404 handler (must be after all routes)
// app.use((req, res, next) => {
//   res.status(404).json({
//     error: 'Route not found',
//     path: req.path,
//     method: req.method
//   });
// });

// // Global error handler (must have 4 parameters)
// app.use((err, req, res, next) => {
//   console.error('Error:', err.stack);
  
//   res.status(err.statusCode || 500).json({
//     error: err.message || 'Internal server error',
//     path: req.path,
//     timestamp: new Date().toISOString()
//   });
// });

// // ============================================
// // 14. START SERVER
// // ============================================

// const PORT = process.env.PORT || 3000;

// app.listen(PORT, () => {
//   console.log(`Express server running on port ${PORT}`);
//   console.log(`http://localhost:${PORT}`);
// });

// // EXAM TIP: Know middleware order, routing methods, error handling pattern
// ```

// ---

// ## 🔄 ASYNCHRONOUS PROGRAMMING

// ```javascript
// // ============================================
// // ASYNCHRONOUS PROGRAMMING - COMPLETE GUIDE
// // ============================================

// console.log('=== UNDERSTANDING THE EVENT LOOP ===\n');

// // ============================================
// // 1. CALL STACK
// // ============================================

// /*
// Call Stack: LIFO (Last In, First Out) data structure
// - Stores function execution contexts
// - Synchronous execution
// */

// function first() {
//   console.log('First function');
//   second();
//   console.log('First function end');
// }

// function second() {
//   console.log('Second function');
//   third();
//   console.log('Second function end');
// }

// function third() {
//   console.log('Third function');
// }

// // Call stack execution:
// // 1. first() pushed
// // 2. second() pushed
// // 3. third() pushed
// // 4. third() popped
// // 5. second() popped
// // 6. first() popped

// first();

// // ============================================
// // 2. CALLBACKS
// // ============================================

// console.log('\n=== CALLBACKS ===\n');

// // Synchronous callback
// function greet(name, callback) {
//   console.log(`Hello ${name}`);
//   callback();
// }

// greet('John', function() {
//   console.log('Callback executed');
// });

// // Asynchronous callback
// console.log('Start');

// setTimeout(() => {
//   console.log('Timeout callback');
// }, 2000);

// console.log('End');
// // Output: Start -> End -> Timeout callback

// // Real-world example: Reading file
// const fs = require('fs');

// fs.readFile('data.txt', 'utf8', (err, data) => {
//   if (err) {
//     console.error('Error reading file:', err);
//     return;
//   }
//   console.log('File content:', data);
// });

// // ============================================
// // 3. CALLBACK HELL (Pyramid of Doom)
// // ============================================

// // Problem: Nested callbacks become unreadable
// fs.readFile('file1.txt', 'utf8', (err1, data1) => {
//   if (err1) {
//     console.error(err1);
//     return;
//   }
  
//   fs.readFile('file2.txt', 'utf8', (err2, data2) => {
//     if (err2) {
//       console.error(err2);
//       return;
//     }
    
//     fs.readFile('file3.txt', 'utf8', (err3, data3) => {
//       if (err3) {
//         console.error(err3);
//         return;
//       }
      
//       console.log('All files read');
//       // More nesting...
//     });
//   });
// });

// // ============================================
// // 4. PROMISES - Solution to Callback Hell
// // ============================================

// console.log('\n=== PROMISES ===\n');

// // Creating a promise
// const myPromise = new Promise((resolve, reject) => {
//   const success = true;
  
//   setTimeout(() => {
//     if (success) {
//       resolve('Operation successful');
//     } else {
//       reject('Operation failed');
//     }
//   }, 1000);
// });

// // Consuming promise
// myPromise
//   .then(result => {
//     console.log(result);
//   })
//   .catch(error => {
//     console.error(error);
//   })
//   .finally(() => {
//     console.log('Promise completed');
//   });

// // Promise-based file reading
// const fsPromises = require('fs').promises;

// fsPromises.readFile('data.txt', 'utf8')
//   .then(data => {
//     console.log('File data:', data);
//     return fsPromises.writeFile('output.txt', data.toUpperCase());
//   })
//   .then(() => {
//     console.log('File written');
//   })
//   .catch(error => {
//     console.error('Error:', error);
//   });

// // ============================================
// // 5. PROMISE CHAINING
// // ============================================

// // Clean, readable chaining
// fsPromises.readFile('file1.txt', 'utf8')
//   .then(data1 => {
//     console.log('File 1:', data1);
//     return fsPromises.readFile('file2.txt', 'utf8');
//   })
//   .then(data2 => {
//     console.log('File 2:', data2);
//     return fsPromises.readFile('file3.txt', 'utf8');
//   })
//   .then(data3 => {
//     console.log('File 3:', data3);
//   })
//   .catch(error => {
//     console.error('Error reading files:', error);
//   });

// // ============================================
// // 6. PROMISE METHODS
// // ============================================

// // Promise.all - Wait for all promises
// const promise1 = Promise.resolve(3);
// const promise2 = new Promise(resolve => setTimeout(() => resolve(5), 1000));
// const promise3 = fetch('https://api.example.com/data');

// Promise.all([promise1, promise2, promise3])
//   .then(results => {
//     console.log('All resolved:', results);
//   })
//   .catch(error => {
//     console.error('One failed:', error);
//   });

// // Promise.race - First to complete
// Promise.race([promise1, promise2])
//   .then(result => {
//     console.log('First to finish:', result);
//   });

// // Promise.allSettled - All complete (success or fail)
// Promise.allSettled([promise1, promise2, promise3])
//   .then(results => {
//     results.forEach((result, i) => {
//       if (result.status === 'fulfilled') {
//         console.log(`Promise ${i}: Success - ${result.value}`);
//       } else {
//         console.log(`Promise ${i}: Failed - ${result.reason}`);
//       }
//     });
//   });

// // Promise.any - First successful
// Promise.any([promise1, promise2, promise3])
//   .then(result => {
//     console.log('First success:', result);
//   });

// // ============================================
// // 7. ASYNC/AWAIT - Modern Approach
// // ============================================

// console.log('\n=== ASYNC/AWAIT ===\n');

// // Convert promise-based code to async/await
// async function readFiles() {
//   try {
//     const data1 = await fsPromises.readFile('file1.txt', 'utf8');
//     console.log('File 1:', data1);
    
//     const data2 = await fsPromises.readFile('file2.txt', 'utf8');
//     console.log('File 2:', data2);
    
//     const data3 = await fsPromises.readFile('file3.txt', 'utf8');
//     console.log('File 3:', data3);
    
//     return 'All files read';
//   } catch (error) {
//     console.error('Error:', error);
//     throw error;
//   }
// }

// // Call async function
// readFiles()
//   .then(message => console.log(message))
//   .catch(err => console.error(err));

// // Parallel execution with async/await
// async function parallelExecution() {
//   try {
//     const [data1, data2, data3] = await Promise.all([
//       fsPromises.readFile('file1.txt', 'utf8'),
//       fsPromises.readFile('file2.txt', 'utf8'),
//       fsPromises.readFile('file3.txt', 'utf8')
//     ]);
    
//     console.log('All files loaded in parallel');
//     return { data1, data2, data3 };
//   } catch (error) {
//     console.error('Error:', error);
//   }
// }

// // ============================================
// // 8. EVENT LOOP DEMONSTRATION
// // ============================================

// console.log('\n=== EVENT LOOP PHASES ===\n');

// console.log('1. Synchronous code');

// setTimeout(() => {
//   console.log('4. setTimeout (Timers phase)');
// }, 0);

// setImmediate(() => {
//   console.log('5. setImmediate (Check phase)');
// });

// process.nextTick(() => {
//   console.log('2. nextTick (Priority queue)');
// });

// Promise.resolve().then(() => {
//   console.log('3. Promise (Microtask queue)');
// });

// console.log('1. More synchronous code');

// // Output order:
// // 1. Synchronous code
// // 1. More synchronous code
// // 2. nextTick (Priority queue)
// // 3. Promise (Microtask queue)
// // 4. setTimeout (Timers phase)
// // 5. setImmediate (Check phase)

// // ============================================
// // 9. CALLBACK ABSTRACTION
// // ============================================

// // Abstracting callback logic into reusable functions
// function fetchData(url, callback) {
//   setTimeout(() => {
//     const data = { url, data: 'Sample data' };
//     callback(null, data);
//   }, 1000);
// }

// function processData(data, callback) {
//   setTimeout(() => {
//     const processed = { ...data, processed: true };
//     callback(null, processed);
//   }, 500);
// }

// // Using abstracted callbacks
// fetchData('https://api.example.com', (err, data) => {
//   if (err) {
//     console.error(err);
//     return;
//   }
  
//   processData(data, (err, result) => {
//     if (err) {
//       console.error(err);
//       return;
//     }
    
//     console.log('Final result:', result);
//   });
// });

// // EXAM TIP: Understand event loop phases, callback queue, microtask queue
// ```

// ---

// ## 🚀 DEPLOYMENT WITH PM2 AND NGINX

// ### PM2 - Process Manager

// **Theory**: PM2 is a production process manager for Node.js applications with built-in load balancer.

// ```bash
// # ============================================
// # PM2 COMMANDS
// # ============================================

// # Installation
// npm install pm2 -g

// # Start application
// pm2 start app.js
// pm2 start app.js --name "my-app"

// # Process management
// pm2 list                    # List all processes
// pm2 show app-name           # Show details
// pm2 stop app-name           # Stop process
// pm2 restart app-name        # Restart process
// pm2 delete app-name         # Remove from PM2
// pm2 reload app-name         # Zero-downtime reload

// # Monitoring
// pm2 monit                   # Monitor all processes
// pm2 logs                    # View logs
// pm2 logs app-name           # Specific app logs

// # Startup script
// pm2 startup                 # Generate startup script
// pm2 save                    # Save current process list

// # Cluster mode (utilize all CPU cores)
// pm2 start app.js -i max     # Max instances
// pm2 start app.js -i 4       # 4 instances

// # Ecosystem file (pm2 config)
// # ecosystem.config.js
// module.exports = {
//   apps: [{
//     name: 'my-app',
//     script: './app.js',
//     instances: 2,
//     exec_mode: 'cluster',
//     env: {
//       NODE_ENV: 'development',
//       PORT: 3000
//     },
//     env_production: {
//       NODE_ENV: 'production',
//       PORT: 8080
//     }
//   }]
// };

// # Use ecosystem file
// pm2 start ecosystem.config.js
// pm2 start ecosystem.config.js --env production
// ```

// ### NGINX - Web Server & Reverse Proxy

// **Theory**: NGINX is a high-performance web server and reverse proxy.

// ```nginx
// # ============================================
// # NGINX CONFIGURATION
// # ============================================

// # /etc/nginx/sites-available/myapp

// server {
//     listen 80;
//     server_name example.com www.example.com;
    
//     # Redirect HTTP to HTTPS
//     return 301 https://$server_name$request_uri;
// }

// server {
//     listen 443 ssl http2;
//     server_name example.com www.example.com;
    
//     # SSL certificates
//     ssl_certificate /etc/letsencrypt/live/example.com/fullchain.pem;
//     ssl_certificate_key /etc/letsencrypt/live/example.com/privkey.pem;
    
//     # Security headers
//     add_header X-Frame-Options "SAMEORIGIN" always;
//     add_header X-XSS-Protection "1; mode=block" always;
//     add_header X-Content-Type-Options "nosniff" always;
    
//     # Serve static files
//     location /static {
//         alias /var/www/myapp/public;
//         expires 30d;
//         add_header Cache-Control "public, immutable";
//     }
    
//     # Proxy to Node.js app
//     location / {
//         proxy_pass http://localhost:3000;
//         proxy_http_version 1.1;
//         proxy_set_header Upgrade $http_upgrade;
//         proxy_set_header Connection 'upgrade';
//         proxy_set_header Host $host;
//         proxy_set_header X-Real-IP $remote_addr;
//         proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
//         proxy_set_header X-Forwarded-Proto $scheme;
//         proxy_cache_bypass $http_upgrade;
//     }
    
//     # Load balancing (multiple Node instances)
//     upstream backend {
//         least_conn;
//         server 127.0.0.1:3000;
//         server 127.0.0.1:3001;
//         server 127.0.0.1:3002;
//     }
    
//     location /api {
//         proxy_pass http://backend;
//     }
// }

// # Enable site
// # sudo ln -s /etc/nginx/sites-available/myapp /etc/nginx/sites-enabled/
// # sudo nginx -t
// # sudo systemctl reload nginx
// ```

// ---

// ## 🎓 EXAM PREPARATION - UNIT II

// ### Important Concepts:

// 1. **Express Framework**: Middleware, routing, request/response handling
// 2. **Middleware Types**: Application, router, error-handling, built-in, third-party
// 3. **Asynchronous Programming**: Call stack, event loop, callbacks, promises, async/await
// 4. **Deployment**: PM2 commands, NGINX configuration

// ### Common Exam Questions:

// **Q1**: What is middleware in Express?
// **A**: Functions with access to req, res, and next(). They execute during request-response cycle and can modify req/res, end the cycle, or call next middleware.

// **Q2**: Explain the event loop and its phases.
// **A**: Event loop handles async operations. Phases: Timers → I/O callbacks → Poll → Check → Close callbacks. Microtasks (Promises) execute between phases.

// **Q3**: Difference between callbacks, promises, and async/await?
// **A**: Callbacks: functions passed as arguments (callback hell issue). Promises: objects representing eventual completion (chainable). Async/await: syntactic sugar for promises (cleaner syntax).

// **Q4**: How does PM2 help in production?
// **A**: Process management, auto-restart on crash, cluster mode for load balancing, monitoring, zero-downtime deployment.

// **Q5**: Purpose of NGINX in Node.js deployment?
// **A**: Reverse proxy, load balancing, SSL termination, serving static files, security headers, caching.

// ### Practice Exercises:

// 1. Build REST API with all CRUD operations
// 2. Implement authentication middleware
// 3. Create error handling middleware
// 4. Convert callback-based code to async/await
// 5. Set up PM2 cluster mode
// 6. Configure NGINX reverse proxy

// ---

// # 📖 UNIT III: MONGODB INTEGRATION (10 Hours)

// ## 🧠 CORE THEORETICAL CONCEPTS

// ### MongoDB Basics

// **Definition**: MongoDB is a NoSQL document database that stores data in flexible, JSON-like documents.

// **Key Features**:
// - Document-oriented storage
// - Schema-less (flexible structure)
// - Horizontal scalability
// - Rich query language
// - Indexing support

// **MongoDB vs SQL**:
// | MongoDB | SQL |
// |---------|-----|
// | Database | Database |
// | Collection | Table |
// | Document | Row |
// | Field | Column |
// | Embedded Documents | Joins |

// ---

// ## 💻 MONGODB OPERATIONS

// ```javascript
// // ============================================
// // MONGODB WITH NODE.JS
// // ============================================

// // Installation:
// // npm install mongodb
// // npm install mongoose

// // ============================================
// // 1. NATIVE MONGODB DRIVER
// // ============================================

// const { MongoClient, ObjectId } = require('mongodb');

// // Connection URL
// const url = 'mongodb://localhost:27017';
// const dbName = 'fullstack_db';

// // Create client
// const client = new MongoClient(url);

// // Connect to MongoDB
// async function connectDB() {
//   try {
//     await client.connect();
//     console.log('Connected to MongoDB');
    
//     const db = client.db(dbName);
//     return db;
//   } catch (error) {
//     console.error('Connection error:', error);
//   }
// }

// // ============================================
// // 2. INSERTING DOCUMENTS
// // ============================================

// async function insertOperations() {
//   const db = await connectDB();
//   const collection = db.collection('users');
  
//   // Insert one document
//   const user = {
//     name: 'John Doe',
//     email: 'john@example.com',
//     age: 30,
//     address: {
//       city: 'New York',
//       country: 'USA'
//     },
//     hobbies: ['reading', 'coding'],
//     createdAt: new Date()
//   };
  
//   const result1 = await collection.insertOne(user);
//   console.log('Inserted ID:', result1.insertedId);
  
//   // Insert multiple documents
//   const users = [
//     { name: 'Jane Smith', email: 'jane@example.com', age: 28 },
//     { name: 'Bob Wilson', email: 'bob@example.com', age: 35 },
//     { name: 'Alice Johnson', email: 'alice@example.com', age: 32 }
//   ];
  
//   const result2 = await collection.insertMany(users);
//   console.log('Inserted count:', result2.insertedCount);
//   console.log('Inserted IDs:', result2.insertedIds);
// }

// // ============================================
// // 3. QUERYING DOCUMENTS
// // ============================================

// async function queryOperations() {
//   const db = await connectDB();
//   const collection = db.collection('users');
  
//   // Find all documents
//   const allUsers = await collection.find({}).toArray();
//   console.log('All users:', allUsers);
  
//   // Find one document
//   const user = await collection.findOne({ name: 'John Doe' });
//   console.log('Found user:', user);
  
//   // Find with conditions
//   const adults = await collection.find({ age: { $gte: 30 } }).toArray();
//   console.log('Adults:', adults);
  
//   // Find with multiple conditions
//   const result = await collection.find({
//     age: { $gte: 25, $lte: 35 },
//     'address.country': 'USA'
//   }).toArray();
  
//   // Projection (select specific fields)
//   const names = await collection.find({}, {
//     projection: { name: 1, email: 1, _id: 0 }
//   }).toArray();
  
//   // Sorting
//   const sorted = await collection.find({})
//     .sort({ age: -1 }) // -1 for descending
//     .toArray();
  
//   // Limiting and skipping
//   const paginated = await collection.find({})
//     .skip(0)
//     .limit(10)
//     .toArray();
  
//   // Count documents
//   const count = await collection.countDocuments({ age: { $gte: 30 } });
//   console.log('Count:', count);
  
//   // Distinct values
//   const ages = await collection.distinct('age');
//   console.log('Unique ages:', ages);
// }

// // ============================================
// // 4. QUERY OPERATORS
// // ============================================

// async function queryOperators() {
//   const db = await connectDB();
//   const collection = db.collection('users');
  
//   // Comparison operators
//   await collection.find({ age: { $eq: 30 } });      // Equal
//   await collection.find({ age: { $ne: 30 } });      // Not equal
//   await collection.find({ age: { $gt: 30 } });      // Greater than
//   await collection.find({ age: { $gte: 30 } });     // Greater than or equal
//   await collection.find({ age: { $lt: 30 } });      // Less than
//   await collection.find({ age: { $lte: 30 } });     // Less than or equal
//   await collection.find({ age: { $in: [25, 30, 35] } });  // In array
//   await collection.find({ age: { $nin: [25, 30] } });     // Not in array
  
//   // Logical operators
//   await collection.find({
//     $and: [
//       { age: { $gte: 25 } },
//       { age: { $lte: 35 } }
//     ]
//   });
  
//   await collection.find({
//     $or: [
//       { age: { $lt: 25 } },
//       { age: { $gt: 35 } }
//     ]
//   });
  
//   await collection.find({
//     age: { $not: { $gte: 30 } }
//   });
  
//   // Element operators
//   await collection.find({ address: { $exists: true } });
//   await collection.find({ age: { $type: 'number' } });
  
//   // Array operators
//   await collection.find({ hobbies: { $all: ['reading', 'coding'] } });
//   await collection.find({ hobbies: { $size: 2 } });
//   await collection.find({ hobbies: 'reading' }); // Array contains
  
//   // Regex
//   await collection.find({ name: { $regex: /^John/, $options: 'i' } });
// }

// // ============================================
// // 5. UPDATING DOCUMENTS
// // ============================================

// async function updateOperations() {
//   const db = await connectDB();
//   const collection = db.collection('users');
  
//   // Update one document
//   const result1 = await collection.updateOne(
//     { name: 'John Doe' },
//     {
//       $set: { age: 31, updatedAt: new Date() },
//       $inc: { loginCount: 1 }
//     }
//   );
//   console.log('Modified count:', result1.modifiedCount);
  
//   // Update multiple documents
//   const result2 = await collection.updateMany(
//     { age: { $gte: 30 } },
//     { $set: { status: 'senior' } }
//   );
  
//   // Replace entire document
//   const result3 = await collection.replaceOne(
//     { _id: new ObjectId('...') },
//     {
//       name: 'John Updated',
//       email: 'john.new@example.com',
//       age: 31
//     }
//   );
  
//   // Update operators
//   await collection.updateOne(
//     { name: 'John Doe' },
//     {
//       $set: { age: 31 },                    // Set field value
//       $unset: { tempField: '' },            // Remove field
//       $inc: { score: 10 },                  // Increment by number
//       $mul: { price: 1.1 },                 // Multiply
//       $rename: { oldName: 'newName' },      // Rename field
//       $min: { lowestScore: 50 },            // Update if less
//       $max: { highestScore: 100 },          // Update if greater
//       $currentDate: { lastModified: true }, // Set to current date
//       $push: { hobbies: 'gaming' },         // Add to array
//       $pull: { hobbies: 'reading' },        // Remove from array
//       $addToSet: { tags: 'new-tag' }        // Add if not exists
//     }
//   );
  
//   // Upsert (update or insert)
//   await collection.updateOne(
//     { email: 'new@example.com' },
//     { $set: { name: 'New User', age: 25 } },
//     { upsert: true }
//   );
// }

// // ============================================
// // 6. DELETING DOCUMENTS
// // ============================================

// async function deleteOperations() {
//   const db = await connectDB();
//   const collection = db.collection('users');
  
//   // Delete one document
//   const result1 = await collection.deleteOne({ name: 'John Doe' });
//   console.log('Deleted count:', result1.deletedCount);
  
//   // Delete multiple documents
//   const result2 = await collection.deleteMany({ age: { $lt: 25 } });
//   console.log('Deleted count:', result2.deletedCount);
  
//   // Delete all documents in collection
//   await collection.deleteMany({});
  
//   // Drop collection
//   await collection.drop();
// }

// // ============================================
// // 7. MONGOOSE ODM (Object Document Mapper)
// // ============================================

// const mongoose = require('mongoose');

// // Connect to MongoDB
// mongoose.connect('mongodb://localhost:27017/fullstack_db', {
//   useNewUrlParser: true,
//   useUnifiedTopology: true
// })
// .then(() => console.log('Mongoose connected'))
// .catch(err => console.error('Mongoose error:', err));

// // Define Schema
// const userSchema = new mongoose.Schema({
//   name: {
//     type: String,
//     required: [true, 'Name is required'],
//     trim: true,
//     minlength: 3,
//     maxlength: 50
//   },
//   email: {
//     type: String,
//     required: true,
//     unique: true,
//     lowercase: true,
//     match: [/^\S+@\S+\.\S+$/, 'Invalid email']
//   },
//   password: {
//     type: String,
//     required: true,
//     minlength: 6
//   },
//   age: {
//     type: Number,
//     min: 18,
//     max: 120
//   },
//   address: {
//     street: String,
//     city: String,
//     country: String,
//     zipCode: String
//   },
//   hobbies: [String],
//   status: {
//     type: String,
//     enum: ['active', 'inactive', 'banned'],
//     default: 'active'
//   },
//   role: {
//     type: String,
//     enum: ['user', 'admin', 'moderator'],
//     default: 'user'
//   }
// }, {
//   timestamps: true // Adds createdAt and updatedAt
// });

// // Indexes
// userSchema.index({ email: 1 });
// userSchema.index({ name: 1, age: -1 });

// // Virtual fields (not stored in DB)
// userSchema.virtual('fullInfo').get(function() {
//   return `${this.name} (${this.age}) - ${this.email}`;
// });

// // Instance methods
// userSchema.methods.isAdmin = function() {
//   return this.role === 'admin';
// };

// // Static methods
// userSchema.statics.findByEmail = function(email) {
//   return this.findOne({ email });
// };

// // Middleware (Hooks)
// userSchema.pre('save', async function(next) {
//   // Hash password before saving
//   if (this.isModified('password')) {
//     // const bcrypt = require('bcrypt');
//     // this.password = await bcrypt.hash(this.password, 10);
//   }
//   next();
// });

// // Create Model
// const User = mongoose.model('User', userSchema);

// // ============================================
// // 8. MONGOOSE OPERATIONS
// // ============================================

// async function mongooseOperations() {
  
//   // CREATE
//   const user = new User({
//     name: 'John Doe',
//     email: 'john@example.com',
//     password: 'password123',
//     age: 30,
//     hobbies: ['reading', 'coding']
//   });
  
//   await user.save();
//   console.log('User created:', user._id);
  
//   // Alternative create
//   const user2 = await User.create({
//     name: 'Jane Smith',
//     email: 'jane@example.com',
//     password: 'password123',
//     age: 28
//   });
  
//   // Create multiple
//   const users = await User.insertMany([
//     { name: 'Bob', email: 'bob@example.com', password: '123', age: 35 },
//     { name: 'Alice', email: 'alice@example.com', password: '123', age: 32 }
//   ]);
  
//   // READ
//   const allUsers = await User.find();
//   const oneUser = await User.findOne({ email: 'john@example.com' });
//   const userById = await User.findById('64abc123...');
  
//   // Query with conditions
//   const adults = await User.find({ age: { $gte: 30 } })
//     .select('name email age')
//     .sort({ age: -1 })
//     .limit(10)
//     .skip(0);
  
//   // Query with populate (if there are references)
//   // const userWithPosts = await User.findById(id).populate('posts');
  
//   // UPDATE
//   const updated1 = await User.updateOne(
//     { email: 'john@example.com' },
//     { $set: { age: 31 } }
//   );
  
//   const updated2 = await User.findByIdAndUpdate(
//     '64abc123...',
//     { age: 31 },
//     { new: true, runValidators: true }
//   );
  
//   const updated3 = await User.findOneAndUpdate(
//     { email: 'john@example.com' },
//     { age: 31 },
//     { new: true }
//   );
  
//   // DELETE
//   await User.deleteOne({ email: 'john@example.com' });
//   await User.findByIdAndDelete('64abc123...');
//   await User.findOneAndDelete({ email: 'john@example.com' });
//   await User.deleteMany({ age: { $lt: 25 } });
  
//   // Count
//   const count = await User.countDocuments({ age: { $gte: 30 } });
  
//   // Validation
//   try {
//     const invalidUser = new User({ name: 'Jo' }); // Too short
//     await invalidUser.save();
//   } catch (error) {
//     console.error('Validation error:', error.message);
//   }
// }

// // ============================================
// // 9. REST API WITH EXPRESS & MONGODB
// // ============================================

// const express = require('express');
// const app = express();

// app.use(express.json());

// // Create user
// app.post('/api/users', async (req, res) => {
//   try {
//     const user = new User(req.body);
//     await user.save();
//     res.status(201).json({
//       success: true,
//       user
//     });
//   } catch (error) {
//     res.status(400).json({
//       success: false,
//       error: error.message
//     });
//   }
// });

// // Get all users
// app.get('/api/users', async (req, res) => {
//   try {
//     const { page = 1, limit = 10, sort = '-createdAt' } = req.query;
    
//     const users = await User.find()
//       .select('-password')
//       .sort(sort)
//       .limit(limit * 1)
//       .skip((page - 1) * limit);
    
//     const count = await User.countDocuments();
    
//     res.json({
//       success: true,
//       users,
//       totalPages: Math.ceil(count / limit),
//       currentPage: page
//     });
//   } catch (error) {
//     res.status(500).json({
//       success: false,
//       error: error.message
//     });
//   }
// });

// // Get user by ID
// app.get('/api/users/:id', async (req, res) => {
//   try {
//     const user = await User.findById(req.params.id).select('-password');
    
//     if (!user) {
//       return res.status(404).json({
//         success: false,
//         error: 'User not found'
//       });
//     }
    
//     res.json({
//       success: true,
//       user
//     });
//   } catch (error) {
//     res.status(500).json({
//       success: false,
//       error: error.message
//     });
//   }
// });

// // Update user
// app.put('/api/users/:id', async (req, res) => {
//   try {
//     const user = await User.findByIdAndUpdate(
//       req.params.id,
//       req.body,
//       { new: true, runValidators: true }
//     ).select('-password');
    
//     if (!user) {
//       return res.status(404).json({
//         success: false,
//         error: 'User not found'
//       });
//     }
    
//     res.json({
//       success: true,
//       user
//     });
//   } catch (error) {
//     res.status(400).json({
//       success: false,
//       error: error.message
//     });
//   }
// });

// // Delete user
// app.delete('/api/users/:id', async (req, res) => {
//   try {
//     const user = await User.findByIdAndDelete(req.params.id);
    
//     if (!user) {
//       return res.status(404).json({
//         success: false,
//         error: 'User not found'
//       });
//     }
    
//     res.json({
//       success: true,
//       message: 'User deleted'
//     });
//   } catch (error) {
//     res.status(500).json({
//       success: false,
//       error: error.message
//     });
//   }
// });

// // Search users
// app.get('/api/users/search/:query', async (req, res) => {
//   try {
//     const users = await User.find({
//       $or: [
//         { name: { $regex: req.params.query, $options: 'i' } },
//         { email: { $regex: req.params.query, $options: 'i' } }
//       ]
//     }).select('-password');
    
//     res.json({
//       success: true,
//       count: users.length,
//       users
//     });
//   } catch (error) {
//     res.status(500).json({
//       success: false,
//       error: error.message
//     });
//   }
// });

// // EXAM TIP: Know CRUD operations, query operators, Mongoose schema & validation
// ```

// ---

// ## 🎓 EXAM PREPARATION - UNIT III

// ### Important Concepts:

// 1. **MongoDB Basics**: Documents, collections, NoSQL vs SQL
// 2. **CRUD Operations**: Insert, find, update, delete
// 3. **Query Operators**: Comparison, logical, element, array operators
// 4. **Mongoose**: Schema, models, validation, middleware
// 5. **REST API**: Integration with Express, error handling

// ### Common Exam Questions:

// **Q1**: What is MongoDB and its advantages?
// **A**: NoSQL document database. Advantages: Flexible schema, scalability, JSON-like documents, rich query language, easy horizontal scaling.

// **Q2**: Difference between updateOne and findOneAndUpdate?
// **A**: updateOne: Returns info about operation. findOneAndUpdate: Returns the document (old or new based on options).

// **Q3**: What is Mongoose and why use it?
// **A**: ODM (Object Document Mapper) for MongoDB. Provides schema validation, middleware, relationships, easier data modeling.

// **Q4**: Explain MongoDB query operators.
// **A**: $eq, $ne, $gt, $gte, $lt, $lte (comparison); $and, $or, $not (logical); $exists, $type (element); $in, $nin, $all (array).

// **Q5**: How to implement pagination in MongoDB?
// **A**: Use skip() and limit() with find(). Calculate: skip((page - 1) * limit).

// ### Practice Exercises:

// 1. Create database schema with Mongoose
// 2. Implement all CRUD operations
// 3. Write complex queries with multiple conditions
// 4. Build complete REST API with error handling
// 5. Implement search and pagination

// ---

// # 📖 UNIT IV: GIT, JENKINS, MAVEN (10 Hours)

// ## 🧠 CORE THEORETICAL CONCEPTS

// ### Git - Version Control System

// **Definition**: Distributed version control system for tracking changes in source code.

// **Key Concepts**:
// - **Repository**: Storage location for code
// - **Commit**: Snapshot of changes
// - **Branch**: Independent line of development
// - **Merge**: Combine branches
// - **Remote**: Server hosting repository

// **Git vs GitHub vs GitLab**:
// - **Git**: Version control software
// - **GitHub**: Cloud hosting service for Git repos
// - **GitLab**: Alternative to GitHub with CI/CD built-in

// ---

// ## 💻 GIT OPERATIONS

// ```bash
// # ============================================
// # GIT COMMANDS - COMPREHENSIVE GUIDE
// # ============================================

// # --- CONFIGURATION ---

// # Set user info
// git config --global user.name "Your Name"
// git config --global user.email "your@email.com"

// # Check config
// git config --list
// git config user.name

// # Set default editor
// git config --global core.editor "code --wait"

// # --- REPOSITORY INITIALIZATION ---

// # Create new repository
// git init

// # Clone existing repository
// git clone https://github.com/user/repo.git
// git clone https://github.com/user/repo.git my-folder

// # --- BASIC WORKFLOW ---

// # Check status
// git status

// # Add files to staging
// git add file.txt
// git add *.js
// git add .                 # Add all files

// # Commit changes
// git commit -m "Commit message"
// git commit -am "Add and commit"  # Add and commit tracked files

// # View commit history
// git log
// git log --oneline
// git log --graph --oneline --all

// # Show changes
// git diff                  # Unstaged changes
// git diff --staged         # Staged changes
// git diff commit1 commit2  # Between commits

// # --- BRANCHING ---

// # List branches
// git branch
// git branch -a             # All branches (local + remote)

// # Create branch
// git branch feature-login
// git checkout -b feature-login  # Create and switch

// # Switch branches
// git checkout main
// git switch main           # Modern way

// # Merge branches
// git checkout main
// git merge feature-login

// # Delete branch
// git branch -d feature-login
// git branch -D feature-login  # Force delete

// # --- REMOTE OPERATIONS ---

// # Add remote
// git remote add origin https://github.com/user/repo.git

// # View remotes
// git remote -v

// # Push to remote
// git push origin main
// git push -u origin main   # Set upstream

// # Pull from remote
// git pull origin main
// git pull                  # From default remote/branch

// # Fetch (without merging)
// git fetch origin

// # --- UNDOING CHANGES ---

// # Discard unstaged changes
// git checkout -- file.txt
// git restore file.txt      # Modern way

// # Unstage files
// git reset HEAD file.txt
// git restore --staged file.txt  # Modern way

// # Undo last commit (keep changes)
// git reset --soft HEAD~1

// # Undo last commit (discard changes)
// git reset --hard HEAD~1

// # Revert commit (creates new commit)
// git revert commit-hash

// # --- STASHING ---

// # Save work temporarily
// git stash
// git stash save "Work in progress"

// # List stashes
// git stash list

// # Apply stash
// git stash apply
// git stash pop             # Apply and remove

// # Drop stash
// git stash drop stash@{0}

// # --- TAGGING ---

// # Create tag
// git tag v1.0.0
// git tag -a v1.0.0 -m "Version 1.0.0"

// # Push tags
// git push origin v1.0.0
// git push origin --tags

// # List tags
// git tag

// # --- ADVANCED OPERATIONS ---

// # Interactive rebase
// git rebase -i HEAD~3

// # Cherry-pick commit
// git cherry-pick commit-hash

// # Show commit details
// git show commit-hash

// # Blame (who changed what)
// git blame file.txt

// # Clean untracked files
// git clean -n              # Dry run
// git clean -f              # Remove files

// # --- GITIGNORE ---

// # Create .gitignore file
// cat > .gitignore << EOF
// node_modules/
// .env
// *.log
// dist/
// .DS_Store
// EOF

// # --- COLLABORATION WORKFLOW ---

// # Fork repository on GitHub
// # Clone your fork
// git clone https://github.com/yourusername/repo.git
// cd repo

// # Add upstream remote
// git remote add upstream https://github.com/original/repo.git

// # Create feature branch
// git checkout -b feature-name

// # Make changes and commit
// git add .
// git commit -m "Add feature"

// # Push to your fork
// git push origin feature-name

// # Create Pull Request on GitHub

// # Update from upstream
// git fetch upstream
// git checkout main
// git merge upstream/main
// git push origin main
// ```

// ---

// ## 🔧 JENKINS - CI/CD AUTOMATION

// **Theory**: Jenkins is an open-source automation server for CI/CD pipelines.

// **Key Concepts**:
// - **CI/CD**: Continuous Integration/Continuous Deployment
// - **Pipeline**: Automated workflow
// - **Job**: Task to be executed
// - **Build**: Process of compiling and testing code
// - **Plugin**: Extends Jenkins functionality

// ### Jenkins Architecture

// ```
// ┌──────────────────┐
// │  Jenkins Master  │ ← Manages jobs, schedules, UI
// └────────┬─────────┘
//          │
//     ┌────┴────┬────────┐
//     │         │        │
// ┌───▼───┐ ┌───▼───┐ ┌──▼────┐
// │ Agent │ │ Agent │ │ Agent │ ← Execute builds
// │   1   │ │   2   │ │   3   │
// └───────┘ └───────┘ └───────┘
// ```

// ```groovy
// // ============================================
// // JENKINS PIPELINE (Jenkinsfile)
// // ============================================

// // Declarative Pipeline
// pipeline {
//     agent any
    
//     environment {
//         NODE_ENV = 'production'
//         PORT = '3000'
//     }
    
//     stages {
//         stage('Checkout') {
//             steps {
//                 git branch: 'main', 
//                     url: 'https://github.com/user/repo.git'
//             }
//         }
        
//         stage('Install Dependencies') {
//             steps {
//                 sh 'npm install'
//             }
//         }
        
//         stage('Run Tests') {
//             steps {
//                 sh 'npm test'
//             }
//         }
        
//         stage('Build') {
//             steps {
//                 sh 'npm run build'
//             }
//         }
        
//         stage('Deploy') {
//             steps {
//                 sh '''
//                     pm2 stop my-app || true
//                     pm2 start npm --name my-app -- start
//                     pm2 save
//                 '''
//             }
//         }
//     }
    
//     post {
//         success {
//             echo 'Deployment successful!'
//         }
//         failure {
//             echo 'Deployment failed!'
//         }
//     }
// }

// // Scripted Pipeline
// node {
//     try {
//         stage('Checkout') {
//             git 'https://github.com/user/repo.git'
//         }
        
//         stage('Build') {
//             sh 'npm install'
//             sh 'npm run build'
//         }
        
//         stage('Test') {
//             sh 'npm test'
//         }
        
//         stage('Deploy') {
//             sh 'pm2 restart my-app'
//         }
        
//         echo 'Pipeline completed successfully'
//     } catch (e) {
//         echo "Pipeline failed: ${e}"
//         throw e
//     }
// }
// ```

// ### Jenkins Configuration

// ```bash
// # Installation (Ubuntu)
// wget -q -O - https://pkg.jenkins.io/debian/jenkins.io.key | sudo apt-key add -
// sudo sh -c 'echo deb http://pkg.jenkins.io/debian-stable binary/ > /etc/apt/sources.list.d/jenkins.list'
// sudo apt update
// sudo apt install jenkins

// # Start Jenkins
// sudo systemctl start jenkins
// sudo systemctl enable jenkins

// # Access: http://localhost:8080

// # Get initial admin password
// sudo cat /var/lib/jenkins/secrets/initialAdminPassword

// # Common Jenkins CLI commands
// java -jar jenkins-cli.jar -s http://localhost:8080/ build job-name
// java -jar jenkins-cli.jar -s http://localhost:8080/ list-jobs
// ```

// ---

// ## 📦 MAVEN - Build Automation

// **Theory**: Maven is a build automation and project management tool for Java projects.

// **Key Concepts**:
// - **POM (Project Object Model)**: XML file defining project configuration
// - **Dependencies**: External libraries
// - **Plugin**: Extends Maven functionality
// - **Lifecycle**: Build process phases

// ### Maven Lifecycle Phases

// ```
// clean → validate → compile → test → package → verify → install → deploy
// ```

// ```xml
// <!-- ============================================
//      MAVEN POM.XML
//      ============================================ -->

// <?xml version="1.0" encoding="UTF-8"?>
// <project xmlns="http://maven.apache.org/POM/4.0.0"
//          xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
//          xsi:schemaLocation="http://maven.apache.org/POM/4.0.0 
//          http://maven.apache.org/xsd/maven-4.0.0.xsd">
    
//     <modelVersion>4.0.0</modelVersion>
    
//     <!-- Project Coordinates -->
//     <groupId>com.example</groupId>
//     <artifactId>my-app</artifactId>
//     <version>1.0.0</version>
//     <packaging>jar</packaging>
    
//     <name>My Application</name>
//     <description>Full Stack Web Application</description>
    
//     <!-- Properties -->
//     <properties>
//         <project.build.sourceEncoding>UTF-8</project.build.sourceEncoding>
//         <maven.compiler.source>11</maven.compiler.source>
//         <maven.compiler.target>11</maven.compiler.target>
//         <spring.version>5.3.20</spring.version>
//     </properties>
    
//     <!-- Dependencies -->
//     <dependencies>
//         <!-- Spring Framework -->
//         <dependency>
//             <groupId>org.springframework</groupId>
//             <artifactId>spring-core</artifactId>
//             <version>${spring.version}</version>
//         </dependency>
        
//         <!-- JUnit for testing -->
//         <dependency>
//             <groupId>junit</groupId>
//             <artifactId>junit</artifactId>
//             <version>4.13.2</version>
//             <scope>test</scope>
//         </dependency>
        
//         <!-- Logging -->
//         <dependency>
//             <groupId>org.slf4j</groupId>
//             <artifactId>slf4j-api</artifactId>
//             <version>1.7.36</version>
//         </dependency>
//     </dependencies>
    
//     <!-- Build Configuration -->
//     <build>
//         <plugins>
//             <!-- Compiler Plugin -->
//             <plugin>
//                 <groupId>org.apache.maven.plugins</groupId>
//                 <artifactId>maven-compiler-plugin</artifactId>
//                 <version>3.10.1</version>
//                 <configuration>
//                     <source>11</source>
//                     <target>11</target>
//                 </configuration>
//             </plugin>
            
//             <!-- JAR Plugin -->
//             <plugin>
//                 <groupId>org.apache.maven.plugins</groupId>
//                 <artifactId>maven-jar-plugin</artifactId>
//                 <version>3.2.2</version>
//                 <configuration>
//                     <archive>
//                         <manifest>
//                             <mainClass>com.example.Main</mainClass>
//                         </manifest>
//                     </archive>
//                 </configuration>
//             </plugin>
            
//             <!-- Surefire Plugin (for tests) -->
//             <plugin>
//                 <groupId>org.apache.maven.plugins</groupId>
//                 <artifactId>maven-surefire-plugin</artifactId>
//                 <version>2.22.2</version>
//             </plugin>
//         </plugins>
//     </build>
    
//     <!-- Repositories -->
//     <repositories>
//         <repository>
//             <id>central</id>
//             <name>Maven Central</name>
//             <url>https://repo.maven.apache.org/maven2</url>
//         </repository>
//     </repositories>
    
// </project>
// ```

// ### Maven Commands

// ```bash
// # ============================================
// # MAVEN COMMANDS
// # ============================================

// # Create new Maven project
// mvn archetype:generate \
//   -DgroupId=com.example \
//   -DartifactId=my-app \
//   -DarchetypeArtifactId=maven-archetype-quickstart \
//   -DinteractiveMode=false

// # Project structure:
// # my-app/
// # ├── pom.xml
// # └── src/
// #     ├── main/
// #     │   └── java/
// #     └── test/
// #         └── java/

// # Clean project
// mvn clean

// # Compile
// mvn compile

// # Run tests
// mvn test

// # Package (create JAR/WAR)
// mvn package

// # Install to local repository
// mvn install

// # Deploy to remote repository
// mvn deploy

// # Run specific phase
// mvn clean install

// # Skip tests
// mvn clean install -DskipTests

// # Run with specific profile
// mvn clean install -Pproduction

// # Generate project documentation
// mvn site

// # Display dependency tree
// mvn dependency:tree

// # Update dependencies
// mvn versions:display-dependency-updates

// # Run application
// mvn exec:java -Dexec.mainClass="com.example.Main"
// ```

// ### Maven Project Structure

// ```
// my-app/
// ├── pom.xml
// ├── src/
// │   ├── main/
// │   │   ├── java/              # Java source files
// │   │   │   └── com/example/
// │   │   ├── resources/         # Config files, properties
// │   │   └── webapp/            # Web files (for WAR)
// │   └── test/
// │       ├── java/              # Test source files
// │       └── resources/         # Test resources
// └── target/                    # Build output
//     ├── classes/
//     ├── test-classes/
//     └── my-app-1.0.0.jar
// ```

// ---

// ## 🎓 EXAM PREPARATION - UNIT IV

// ### Important Concepts:

// 1. **Git**: Version control, branching, merging, remote operations
// 2. **GitHub/GitLab**: Repository hosting, collaboration, pull requests
// 3. **Jenkins**: CI/CD pipelines, jobs, agents, plugins
// 4. **Maven**: POM.xml, dependencies, lifecycle, plugins

// ### Common Exam Questions:

// **Q1**: Difference between Git, GitHub, and GitLab?
// **A**: Git is version control software. GitHub/GitLab are cloud platforms hosting Git repositories with additional features (CI/CD, issue tracking).

// **Q2**: What is CI/CD?
// **A**: Continuous Integration: Automatically test code when pushed. Continuous Deployment: Automatically deploy tested code to production.

// **Q3**: Explain Git branching strategy.
// **A**: Main/master (production), develop (integration), feature branches (new features), hotfix branches (urgent fixes).

// **Q4**: What is POM.xml in Maven?
// **A**: Project Object Model - XML file defining project configuration, dependencies, plugins, build settings.

// **Q5**: Explain Maven build lifecycle.
// **A**: validate → compile → test → package → verify → install → deploy

// ### Practice Exercises:

// 1. Initialize Git repo, make commits, create branches
// 2. Clone repository, make changes, create pull request
// 3. Write Jenkinsfile for Node.js application
// 4. Create Maven project with dependencies
// 5. Set up CI/CD pipeline with Jenkins and Git

// ---

// # 📖 UNIT V: DOCKER (10 Hours)

// ## 🧠 CORE THEORETICAL CONCEPTS

// ### Docker Basics

// **Definition**: Docker is a platform for developing, shipping, and running applications in containers.

// **Container**: Lightweight, standalone package containing application and its dependencies.

// **Image**: Read-only template used to create containers.

// ### VM vs Docker

// ```
// VIRTUAL MACHINE              DOCKER CONTAINER
// ┌─────────────────┐         ┌─────────────────┐
// │   Application   │         │   Application   │
// │   Binaries/Libs │         │   Binaries/Libs │
// ├─────────────────┤         ├─────────────────┤
// │   Guest OS      │         │                 │
// ├─────────────────┤         │  Docker Engine  │
// │   Hypervisor    │         └─────────────────┘
// ├─────────────────┤         ┌─────────────────┐
// │   Host OS       │         │   Host OS       │
// └─────────────────┘         └─────────────────┘

// VMs:                        Containers:
// - Heavy (GBs)              - Lightweight (MBs)
// - Slow startup            - Fast startup (seconds)
// - Full OS per VM          - Share host OS kernel
// - Resource intensive      - Efficient resource use
// ```

// **Docker Architecture**:
// ```
// ┌──────────────────────────────────────┐
// │         Docker Client (CLI)          │
// └───────────────┬──────────────────────┘
//                 │
//                 ▼
// ┌──────────────────────────────────────┐
// │         Docker Daemon (Server)       │
// ├──────────────────────────────────────┤
// │  - Manages containers                │
// │  - Builds images                     │
// │  - Pulls/pushes to registries       │
// └───────────────┬──────────────────────┘
//                 │
//         ┌───────┴────────┐
//         │                │
// ┌───────▼─────┐   ┌──────▼───────┐
// │  Containers │   │   Images     │
// └─────────────┘   └──────────────┘
// ```

// ---

// ## 💻 DOCKER COMMANDS & OPERATIONS

// ```bash
// # ============================================
// # DOCKER COMMANDS - COMPLETE GUIDE
// # ============================================

// # --- DOCKER INSTALLATION ---

// # Ubuntu/Debian
// sudo apt update
// sudo apt install docker.io
// sudo systemctl start docker
// sudo systemctl enable docker

// # Add user to docker group (no sudo needed)
// sudo usermod -aG docker $USER

// # Verify installation
// docker --version
// docker info

// # --- WORKING WITH IMAGES ---

// # List images
// docker images
// docker image ls

// # Pull image from Docker Hub
// docker pull node:18
// docker pull nginx:latest
// docker pull mongo:6.0

// # Search images
// docker search node

// # Remove image
// docker rmi image-name
// docker rmi image-id
// docker image rm image-name

// # Remove all unused images
// docker image prune

// # Tag image
// docker tag image:tag myimage:newtag

// # Build image from Dockerfile
// docker build -t myapp:1.0 .
// docker build -t myapp:latest -f Dockerfile.prod .

// # --- RUNNING CONTAINERS ---

// # Run container
// docker run nginx

// # Run in detached mode (background)
// docker run -d nginx

// # Run with name
// docker run -d --name my-nginx nginx

// # Run with port mapping
// docker run -d -p 8080:80 nginx
// # Host:Container (access on localhost:8080)

// # Run with volume mount
// docker run -d -v /host/path:/container/path nginx

// # Run with environment variables
// docker run -d -e NODE_ENV=production myapp

// # Run interactively
// docker run -it ubuntu /bin/bash

// # Run and remove after exit
// docker run --rm -it ubuntu

// # --- CONTAINER MANAGEMENT ---

// # List running containers
// docker ps

// # List all containers (including stopped)
// docker ps -a

// # Start container
// docker start container-name
// docker start container-id

// # Stop container
// docker stop container-name

// # Restart container
// docker restart container-name

// # Pause container
// docker pause container-name
// docker unpause container-name

// # Remove container
// docker rm container-name
// docker rm -f container-name  # Force remove running container

// # Remove all stopped containers
// docker container prune

// # --- CONTAINER INSPECTION ---

// # View logs
// docker logs container-name
// docker logs -f container-name  # Follow logs
// docker logs --tail 100 container-name

// # Execute command in running container
// docker exec -it container-name /bin/bash
// docker exec container-name ls -la

// # Inspect container
// docker inspect container-name

// # View resource usage
// docker stats
// docker stats container-name

// # View processes
// docker top container-name

// # --- DOCKER HUB ---

// # Login to Docker Hub
// docker login

// # Push image
// docker tag myapp username/myapp:1.0
// docker push username/myapp:1.0

// # Logout
// docker logout

// # --- DOCKER NETWORKS ---

// # List networks
// docker network ls

// # Create network
// docker network create mynetwork

// # Run container in network
// docker run -d --network mynetwork --name web nginx

// # Connect container to network
// docker network connect mynetwork container-name

// # Disconnect from network
// docker network disconnect mynetwork container-name

// # Inspect network
// docker network inspect mynetwork

// # Remove network
// docker network rm mynetwork

// # --- DOCKER VOLUMES ---

// # List volumes
// docker volume ls

// # Create volume
// docker volume create myvolume

// # Use volume
// docker run -d -v myvolume:/data nginx

// # Inspect volume
// docker volume inspect myvolume

// # Remove volume
// docker volume rm myvolume

// # Remove unused volumes
// docker volume prune

// # --- CLEANUP ---

// # Remove all stopped containers
// docker container prune

// # Remove all unused images
// docker image prune -a

// # Remove everything unused
// docker system prune -a --volumes
// ```

// ---

// ## 📝 DOCKERFILE - Building Custom Images

// ```dockerfile
// # ============================================
// # DOCKERFILE FOR NODE.JS APPLICATION
// # ============================================

// # Base image
// FROM node:18-alpine

// # Set working directory
// WORKDIR /app

// # Copy package files
// COPY package*.json ./

// # Install dependencies
// RUN npm install --production

// # Copy application code
// COPY . .

// # Expose port
// EXPOSE 3000

// # Set environment variables
// ENV NODE_ENV=production
// ENV PORT=3000

// # Create non-root user
// RUN addgroup -g 1001 -S nodejs
// RUN adduser -S nodejs -u 1001

// # Change ownership
// RUN chown -R nodejs:nodejs /app

// # Switch to non-root user
// USER nodejs

// # Health check
// HEALTHCHECK --interval=30s --timeout=3s --start-period=40s \
//   CMD node healthcheck.js || exit 1

// # Start application
// CMD ["node", "server.js"]

// # Alternative: Use npm start
// # CMD ["npm", "start"]

// # ============================================
// # MULTI-STAGE BUILD (Optimized)
// # ============================================

// # Build stage
// FROM node:18-alpine AS builder

// WORKDIR /app

// COPY package*.json ./
// RUN npm ci

// COPY . .
// RUN npm run build

// # Production stage
// FROM node:18-alpine

// WORKDIR /app

// COPY package*.json ./
// RUN npm ci --production

// # Copy built files from builder stage
// COPY --from=builder /app/dist ./dist

// EXPOSE 3000

// CMD ["node", "dist/server.js"]

// # ============================================
// # DOCKERFILE INSTRUCTIONS
// # ============================================

// # FROM - Base image
// FROM ubuntu:20.04
// FROM node:18
// FROM python:3.9-slim

// # WORKDIR - Set working directory
// WORKDIR /app

// # COPY - Copy files from host to container
// COPY file.txt /app/
// COPY . .
// COPY src/ /app/src/

// # ADD - Copy and extract (use COPY instead usually)
// ADD archive.tar.gz /app/

// # RUN - Execute commands during build
// RUN apt-get update && apt-get install -y curl
// RUN npm install
// RUN mkdir -p /app/logs

// # ENV - Set environment variables
// ENV NODE_ENV=production
// ENV PORT=3000
// ENV DATABASE_URL=mongodb://localhost:27017/mydb

// # EXPOSE - Document port (doesn't publish)
// EXPOSE 3000
// EXPOSE 8080

// # VOLUME - Create mount point
// VOLUME /app/data

// # USER - Set user for RUN, CMD, ENTRYPOINT
// USER nodejs

// # CMD - Default command (can be overridden)
// CMD ["node", "server.js"]
// CMD ["npm", "start"]

// # ENTRYPOINT - Preferred command (harder to override)
// ENTRYPOINT ["node"]
// CMD ["server.js"]  # Can override this part

// # ARG - Build-time variables
// ARG NODE_VERSION=18
// FROM node:${NODE_VERSION}

// # LABEL - Add metadata
// LABEL maintainer="your@email.com"
// LABEL version="1.0"
// LABEL description="Node.js application"

// # ============================================
// # BEST PRACTICES
// # ============================================

// # 1. Use specific tags, not 'latest'
// FROM node:18-alpine  # Good
// FROM node:latest     # Bad

// # 2. Minimize layers (combine RUN commands)
// RUN apt-get update && \
//     apt-get install -y curl git && \
//     rm -rf /var/lib/apt/lists/*

// # 3. Use .dockerignore
// # Create .dockerignore file:
// # node_modules
// # npm-debug.log
// # .git
// # .env

// # 4. Order matters (leverage cache)
// # Copy package.json first, then code
// COPY package*.json ./
// RUN npm install
// COPY . .

// # 5. Use multi-stage builds
// # Reduces final image size

// # 6. Don't run as root
// USER nodejs

// # 7. Use HEALTHCHECK
// HEALTHCHECK CMD curl --fail http://localhost:3000/health || exit 1
// ```

// ---

// ## 🐳 DOCKER COMPOSE - Multi-Container Applications

// ```yaml
// # ============================================
// # DOCKER-COMPOSE.YML
// # ============================================

// version: '3.8'

// services:
//   # Node.js Application
//   app:
//     build:
//       context: .
//       dockerfile: Dockerfile
//     container_name: nodejs-app
//     restart: unless-stopped
//     ports:
//       - "3000:3000"
//     environment:
//       - NODE_ENV=production
//       - PORT=3000
//       - MONGO_URL=mongodb://mongo:27017/mydb
//       - REDIS_URL=redis://redis:6379
//     volumes:
//       - ./logs:/app/logs
//       - app-data:/app/data
//     depends_on:
//       - mongo
//       - redis
//     networks:
//       - app-network
//     command: npm start

//   # MongoDB Database
//   mongo:
//     image: mongo:6.0
//     container_name: mongodb
//     restart: unless-stopped
//     ports:
//       - "27017:27017"
//     environment:
//       - MONGO_INITDB_ROOT_USERNAME=admin
//       - MONGO_INITDB_ROOT_PASSWORD=password123
//       - MONGO_INITDB_DATABASE=mydb
//     volumes:
//       - mongo-data:/data/db
//       - ./mongo-init:/docker-entrypoint-initdb.d
//     networks:
//       - app-network

//   # Redis Cache
//   redis:
//     image: redis:7-alpine
//     container_name: redis-cache
//     restart: unless-stopped
//     ports:
//       - "6379:6379"
//     volumes:
//       - redis-data:/data
//     networks:
//       - app-network
//     command: redis-server --appendonly yes

//   # Nginx Reverse Proxy
//   nginx:
//     image: nginx:alpine
//     container_name: nginx-proxy
//     restart: unless-stopped
//     ports:
//       - "80:80"
//       - "443:443"
//     volumes:
//       - ./nginx.conf:/etc/nginx/nginx.conf
//       - ./ssl:/etc/nginx/ssl
//     depends_on:
//       - app
//     networks:
//       - app-network

// # Volumes
// volumes:
//   mongo-data:
//   redis-data:
//   app-data:

// # Networks
// networks:
//   app-network:
//     driver: bridge

// # ============================================
// # DOCKER COMPOSE COMMANDS
// # ============================================

// # Start services
// docker-compose up

// # Start in detached mode
// docker-compose up -d

// # Build and start
// docker-compose up --build

// # Start specific service
// docker-compose up app

// # Stop services
// docker-compose down

// # Stop and remove volumes
// docker-compose down -v

// # View logs
// docker-compose logs
// docker-compose logs -f app

// # List containers
// docker-compose ps

// # Execute command
// docker-compose exec app npm test

// # Scale services
// docker-compose up --scale app=3

// # Restart services
// docker-compose restart

// # View config
// docker-compose config
// ```

// ---

// ## 🚀 PORT FORWARDING & NETWORKING

// ```bash
// # ============================================
// # PORT FORWARDING EXAMPLES
// # ============================================

// # Basic port mapping
// # -p HOST_PORT:CONTAINER_PORT
// docker run -d -p 8080:80 nginx
// # Access: http://localhost:8080

// # Multiple ports
// docker run -d -p 8080:80 -p 8443:443 nginx

// # Bind to specific IP
// docker run -d -p 127.0.0.1:8080:80 nginx

// # Random host port
// docker run -d -p 80 nginx
// # Docker assigns random host port

// # List port mappings
// docker port container-name

// # ============================================
// # NETWORKING EXAMPLES
// # ============================================

// # Create custom network
// docker network create fullstack-network

// # Run MongoDB
// docker run -d \
//   --name mongo \
//   --network fullstack-network \
//   mongo:6.0

// # Run Node.js app (connects to MongoDB using hostname 'mongo')
// docker run -d \
//   --name app \
//   --network fullstack-network \
//   -p 3000:3000 \
//   -e MONGO_URL=mongodb://mongo:27017/mydb \
//   myapp:latest

// # Inspect network
// docker network inspect fullstack-network

// # ============================================
// # COMPLETE EXAMPLE
// # ============================================

// # 1. Create network
// docker network create myapp-net

// # 2. Run MongoDB
// docker run -d \
//   --name mongodb \
//   --network myapp-net \
//   -v mongo-data:/data/db \
//   -e MONGO_INITDB_ROOT_USERNAME=admin \
//   -e MONGO_INITDB_ROOT_PASSWORD=password \
//   mongo:6.0

// # 3. Run Redis
// docker run -d \
//   --name redis \
//   --network myapp-net \
//   -v redis-data:/data \
//   redis:alpine

// # 4. Run Application
// docker run -d \
//   --name webapp \
//   --network myapp-net \
//   -p 3000:3000 \
//   -e MONGO_URL=mongodb://admin:password@mongodb:27017/mydb \
//   -e REDIS_URL=redis://redis:6379 \
//   -v $(pwd)/logs:/app/logs \
//   myapp:latest

// # 5. Run Nginx
// docker run -d \
//   --name nginx \
//   --network myapp-net \
//   -p 80:80 \
//   -v $(pwd)/nginx.conf:/etc/nginx/nginx.conf \
//   nginx:alpine
// ```

// ---

// ## 🎓 EXAM PREPARATION - UNIT V

// ### Important Concepts:

// 1. **Docker Basics**: Containers vs VMs, images, containers
// 2. **Dockerfile**: Instructions, best practices, multi-stage builds
// 3. **Docker Commands**: Run, build, push, pull, exec, logs
// 4. **Docker Compose**: Multi-container applications, services, volumes
// 5. **Networking**: Port forwarding, custom networks, container communication

// ### Common Exam Questions:

// **Q1**: Difference between Docker container and Virtual Machine?
// **A**: Container: Shares host OS kernel, lightweight, fast startup. VM: Full OS per instance, heavy, slower startup. Containers are more efficient.

// **Q2**: What is Dockerfile?
// **A**: Text file with instructions to build Docker image. Contains: FROM (base image), COPY (files), RUN (commands), EXPOSE (ports), CMD (startup command).

// **Q3**: Explain Docker layers and caching.
// **A**: Each Dockerfile instruction creates a layer. Layers are cached. If instruction unchanged, cached layer used. Order matters for optimization.

// **Q4**: What is Docker Compose?
// **A**: Tool for defining and running multi-container applications using YAML file. Manages services, networks, volumes together.

// **Q5**: How do containers communicate?
// **A**: Through Docker networks. Containers in same network can communicate using container names as hostnames.

// ### Practice Exercises:

// 1. Write Dockerfile for Node.js application
// 2. Build and run custom Docker image
// 3. Create docker-compose.yml with Node.js + MongoDB
// 4. Set up multi-container application with networking
// 5. Implement port forwarding and volume mounting

// ---

// # 🎯 KEY TERMS & DEFINITIONS

// ## Node.js & JavaScript
// - **Node.js**: JavaScript runtime for server-side programming
// - **V8 Engine**: Chrome's JavaScript engine
// - **Event Loop**: Handles asynchronous operations
// - **Non-blocking I/O**: Async operations don't block execution
// - **NPM**: Node Package Manager
// - **Module**: Reusable code block
// - **Buffer**: Binary data handler
// - **Stream**: Data flow in chunks

// ## Express & APIs
// - **Express**: Minimal web framework for Node.js
// - **Middleware**: Function in request-response cycle
// - **Routing**: URL to handler mapping
// - **REST API**: Architectural style for web services
// - **Endpoint**: Specific API URL
// - **HTTP Methods**: GET, POST, PUT, DELETE, PATCH
// - **Status Codes**: 200 (OK), 201 (Created), 404 (Not Found), 500 (Error)

// ## Asynchronous Programming
// - **Callback**: Function passed as argument
// - **Promise**: Object representing async operation result
// - **Async/Await**: Syntactic sugar for promises
// - **Callback Hell**: Deeply nested callbacks
// - **Microtask**: High-priority async task (Promises)
// - **Macrotask**: Regular async task (setTimeout)

// ## MongoDB
// - **NoSQL**: Non-relational database
// - **Document**: JSON-like data structure
// - **Collection**: Group of documents (like table)
// - **Schema**: Data structure definition (Mongoose)
// - **CRUD**: Create, Read, Update, Delete
// - **Query**: Database search operation
// - **Index**: Improves query performance
// - **Aggregation**: Data processing pipeline

// ## DevOps Tools
// - **Version Control**: Track code changes (Git)
// - **Repository**: Code storage location
// - **Commit**: Code snapshot
// - **Branch**: Independent development line
// - **Merge**: Combine branches
// - **CI/CD**: Continuous Integration/Deployment
// - **Pipeline**: Automated workflow
// - **Jenkins**: Automation server
// - **Maven**: Build automation tool (Java)
// - **POM**: Project Object Model (Maven config)

// ## Docker & Containers
// - **Container**: Isolated application environment
// - **Image**: Container blueprint
// - **Dockerfile**: Instructions to build image
// - **Docker Hub**: Container image registry
// - **Volume**: Persistent data storage
// - **Port Forwarding**: Map container port to host
// - **Network**: Container communication channel
// - **Docker Compose**: Multi-container orchestration
// - **Layer**: Cached Dockerfile instruction

// ## Security & Authentication
// - **Authentication**: Verify user identity
// - **Authorization**: Check user permissions
// - **JWT**: JSON Web Token
// - **Session**: Server-side user data
// - **Cookie**: Client-side data storage
// - **Token**: Access credential
// - **Hashing**: One-way encryption
// - **CORS**: Cross-Origin Resource Sharing

// ## Web Development
// - **Frontend**: Client-side (browser)
// - **Backend**: Server-side
// - **Full Stack**: Frontend + Backend
// - **API**: Application Programming Interface
// - **HTTP**: HyperText Transfer Protocol
// - **HTTPS**: Secure HTTP
// - **SSL/TLS**: Encryption protocols
// - **Load Balancer**: Distribute traffic
// - **Reverse Proxy**: Server intermediary (Nginx)
// - **Deployment**: Publish application

// ---

// # 📚 EXAM TIPS & STRATEGIES

// ## Unit-wise Preparation

// ### Unit I (Node.js Basics) - 5 Hours
// **Focus Areas**:
// - Node.js architecture and features
// - Built-in modules: Buffer, FS, HTTP, OS, Path, Util, URL
// - Module system: require(), module.exports
// - NPM: local vs global packages

// **Practice**: Write programs using each built-in module

// ### Unit II (Advanced Node.js) - 10 Hours
// **Focus Areas**:
// - Express framework and middleware
// - Routing and HTTP methods
// - Asynchronous programming concepts
// - Event loop phases
// - PM2 and Nginx deployment

// **Practice**: Build REST API with all CRUD operations

// ### Unit III (MongoDB) - 10 Hours
// **Focus Areas**:
// - CRUD operations
// - Query operators
// - Mongoose schemas and models
// - Validation
// - REST API integration

// **Practice**: Create database-backed application

// ### Unit IV (Git, Jenkins, Maven) - 10 Hours
// **Focus Areas**:
// - Git commands and workflow
// - Jenkins pipeline
// - Maven POM.xml and lifecycle

// **Practice**: Set up Git repo, write Jenkinsfile

// ### Unit V (Docker) - 10 Hours
// **Focus Areas**:
// - Docker vs VM
// - Dockerfile instructions
// - Docker commands
// - Docker Compose
// - Networking and port forwarding

// **Practice**: Containerize Node.js application

// ---

// ## Common Mistakes to Avoid

// 1. **Forgetting async/await error handling** - Always use try-catch
// 2. **Not calling next() in middleware** - Request hangs
// 3. **Mixing callback and promise styles** - Choose one approach
// 4. **Forgetting to connect to database** - Check connection first
// 5. **Not validating user input** - Always validate and sanitize
// 6. **Hardcoding credentials** - Use environment variables
// 7. **Ignoring error handling** - Implement proper error middleware
// 8. **Not using .dockerignore** - Large image sizes
// 9. **Running Docker as root** - Security risk

// ---

// ## Quick Reference Cheat Sheet

// ```javascript
// // Express Server
// const express = require('express');
// const app = express();
// app.use(express.json());
// app.get('/', (req, res) => res.json({ msg: 'Hello' }));
// app.listen(3000);

// // MongoDB with Mongoose
// const mongoose = require('mongoose');
// mongoose.connect('mongodb://localhost/db');
// const Schema = new mongoose.Schema({ name: String });
// const Model = mongoose.model('Model', Schema);

// // Async/Await
// async function getData() {
//   try {
//     const data = await Model.find();
//     return data;
//   } catch (error) {
//     console.error(error);
//   }
// }

// // Docker
// // Dockerfile: FROM node:18, WORKDIR /app, COPY, RUN, EXPOSE, CMD
// // Build: docker build -t myapp .
// // Run: docker run -p 3000:3000 myapp

// // Git
// // git init, add, commit, push, pull, branch, merge
// ```

// ---

// ## Final Project Checklist

// ✅ Node.js backend with Express  
// ✅ MongoDB database integration  
// ✅ RESTful API with CRUD operations  
// ✅ Authentication & authorization  
// ✅ Error handling middleware  
// ✅ Input validation  
// ✅ Git version control  
// ✅ Dockerfile and docker-compose  
// ✅ Jenkins CI/CD pipeline (optional)  
// ✅ Nginx configuration (optional)  
// ✅ Frontend integration (Angular/React)  
// ✅ Documentation (README.md)  
// ✅ Deployed and accessible

// ---

// # 🎉 CONCLUSION

// This comprehensive guide covers all 5 units of the Full Stack Web Development syllabus:

// 1. **Node.js Fundamentals** - Built-in packages, modules, NPM
// 2. **Express & Async Programming** - Framework, middleware, callbacks, promises
// 3. **MongoDB Integration** - CRUD operations, Mongoose, REST APIs
// 4. **DevOps Tools** - Git, Jenkins, Maven
// 5. **Docker** - Containers, images, deployment

// **Best wishes for your exam!** 🚀

// Remember: Practice coding, understand concepts deeply, and build projects to reinforce learning.