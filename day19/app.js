async function getUser() {
  try {
    const response = await fetch('https://typicode.com');
    if (!response.ok) {
      throw new Error(`HTTP error! Status: ${response.status}`);
    }
    const data = await response.json();
    console.log(data.name);
  } catch (error) {
    console.error('Fetch failed:', error.message);
  }
}
getUser();

const http=require("node:http");
const server=http.createServer((req,res)=>{
  if (req.url === '/') {
    res.writeHead(200, { 'Content-Type': 'text/plain' });
    res.end('Home Page');
  } else if (req.url === '/about') {
    res.writeHead(200, { 'Content-Type': 'text/plain' });
    res.end('About Page');
  } else {
    res.writeHead(404, { 'Content-Type': 'text/plain' });
    res.end('404 Page Not Found');
  }
});
server.listen(3000,'127.0.0.1',()=>{
    console.log("Server is live at http://localhost:3000");
})


