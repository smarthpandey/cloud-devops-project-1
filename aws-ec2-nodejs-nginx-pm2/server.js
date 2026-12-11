const http = require('http');
http.createServer((req,res) => { res.writeHead(200, {'Content-Type':'text/html'}); res.end('<h1>Hello Kutkut!</h1><h2>Node.js App Running on AWS EC2</h2>'); }).listen(3000,'127.0.0.1',() => console.log('App running on port 3000'));
