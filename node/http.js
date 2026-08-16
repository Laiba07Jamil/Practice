const http = require('http');
const fs = require('fs');

const html = fs.readFileSync('./02-express-tutorial/navbar-app/index.html', 'utf8');
const css = fs.readFileSync('./02-express-tutorial/navbar-app/styles.css', 'utf8');
const logo = fs.readFileSync('./02-express-tutorial/navbar-app/logo.svg','utf8');
const browser = fs.readFileSync('./02-express-tutorial/navbar-app/browser-app.js','utf8');

const server = http.createServer((req, res) => {
    const url = req.url;

    if (url === '/') {
        res.writeHead(200, { 'Content-Type': 'text/html' });
        res.end(html);
    }
    else if (url === '/styles.css') {
        res.writeHead(200, { 'Content-Type': 'text/css' });
        res.end(css);
    }
    else if (url === '/logo.svg') {
        res.writeHead(200, { 'Content-Type': 'image/svg+xml' });
        res.end(logo);
    }
    else if (url === '/about') {
        res.writeHead(200, { 'Content-Type': 'text/html' });
        res.end('<h1>About Page</h1>');
    }
    else {
        res.writeHead(404, { 'Content-Type': 'text/plain' });
        res.end('Page Not Found');
    }
});

server.listen(5000, () => {
    console.log('Server is listening on http://localhost:5000');
});