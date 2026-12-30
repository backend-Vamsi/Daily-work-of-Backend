setTimeout(()=>{
    console.log("hello Vamsi");
},2000);

setTimeout(()=>{
    console.log("hello Viswa");
},2000);

// 1. Import the built-in http module
const http = require('node:http');

// 2. Define the hostname and port
const hostname = '127.0.0.1'; // Localhost
const port = 3000;

// 3. Create the server
const server = http.createServer((req, res) => {
  // Set the HTTP status code and response headers
  res.statusCode = 200;
  res.setHeader('Content-Type', 'text/plain');
  
  // Send the response body and close the connection
  res.end('Hello from your Node.js server!\n');
});

server.listen(port, hostname, () => {
  console.log(`Server running at http://${hostname}:${port}/`);
});
console.log("hello World");