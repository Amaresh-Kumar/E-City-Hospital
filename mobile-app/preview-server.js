const http = require('http');
const fs = require('fs');
const path = require('path');

const root = path.resolve(__dirname, 'build', 'web');
const mimeTypes = {
  '.html': 'text/html',
  '.js': 'application/javascript',
  '.json': 'application/json',
  '.wasm': 'application/wasm',
  '.css': 'text/css',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon',
};

http.createServer((request, response) => {
  const pathname = request.url === '/' ? '/index.html' : request.url.split('?')[0];
  const filePath = path.resolve(root, '.' + pathname);

  fs.readFile(filePath, (error, data) => {
    if (error) {
      response.writeHead(404);
      response.end('Not found');
      return;
    }

    response.writeHead(200, {
      'Content-Type': mimeTypes[path.extname(filePath).toLowerCase()] ||
        'application/octet-stream',
    });
    response.end(data);
  });
}).listen(8080, '127.0.0.1', () => {
  console.log(`Serving ${root} at http://127.0.0.1:8080`);
});
