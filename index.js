const http = require('http');
http.createServer((req, res) => {
  res.end('Hello World\n');
}).listen(8000, () => {
  console.log('Server running at http://localhost:8000/');
});