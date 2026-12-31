setTimeout(()=>{
    console.log("hello Vamsi");
},2000);

setTimeout(()=>{
    console.log("hello Viswa");
},2000);


const http = require('node:http');
const hostname = '127.0.0.1';
const port = 3000;
const server = http.createServer((req,res) => {
  res.statusCode = 200;
  res.setHeader('Content-Type', 'text/plain');
  res.end('Hello from your Node.js server!\n');
});
server.listen(port, hostname, () => {
  console.log(`Server running at http://${hostname}:${port}/`);
});
console.log("hello World");