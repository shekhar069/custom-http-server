// Custom HTTP server using Node.js built-in 'http' module
// Features:
// - Serves files from ./public
// - Basic routing for / and /api/hello
// - Content-Type detection
// - Graceful error handling (EADDRINUSE etc.)
// - Configurable port via PORT env var
const http = require('http');
const fs = require('fs');
const path = require('path');
const url = require('url');

const PORT = parseInt(process.env.PORT, 10) || 3000;
const PUBLIC_DIR = path.join(__dirname, 'public');

const mimeTypes = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon',
  '.txt': 'text/plain; charset=utf-8'
};

function sendFile(res, filepath, statusCode=200) {
  const ext = path.extname(filepath).toLowerCase();
  const contentType = mimeTypes[ext] || 'application/octet-stream';
  fs.readFile(filepath, (err, data) => {
    if (err) {
      console.error('File read error:', err);
      res.writeHead(500, {'Content-Type': 'text/plain; charset=utf-8'});
      res.end('500 - Internal Server Error');
      return;
    }
    res.writeHead(statusCode, {'Content-Type': contentType});
    res.end(data);
  });
}

function serveStatic(req, res) {
  const parsed = url.parse(req.url);
  let pathname = decodeURIComponent(parsed.pathname);

  if (pathname === '/') pathname = '/index.html';
  // Prevent path traversal
  const safePath = path.normalize(path.join(PUBLIC_DIR, pathname));
  if (!safePath.startsWith(PUBLIC_DIR)) {
    res.writeHead(400, {'Content-Type': 'text/plain; charset=utf-8'});
    res.end('400 - Bad Request');
    return;
  }

  fs.stat(safePath, (err, stats) => {
    if (err || !stats.isFile()) {
      res.writeHead(404, {'Content-Type': 'text/plain; charset=utf-8'});
      res.end('404 - Not Found');
      return;
    }
    sendFile(res, safePath, 200);
  });
}

const server = http.createServer((req, res) => {
  const parsed = url.parse(req.url, true);
  console.log(`[${new Date().toISOString()}] ${req.method} ${parsed.pathname}`);

  // Simple API route example
  if (parsed.pathname === '/api/hello') {
    res.writeHead(200, {'Content-Type': 'application/json; charset=utf-8'});
    res.end(JSON.stringify({message: 'Hello from custom HTTP server!', time: new Date().toISOString()}));
    return;
  }

  // Serve static files for everything else
  serveStatic(req, res);
});

server.listen(PORT, () => {
  console.log(`Server listening on port ${PORT} (http://localhost:${PORT})`);
});

server.on('error', (err) => {
  if (err.code === 'EADDRINUSE') {
    console.error(`Port ${PORT} is already in use. Try a different port or stop the process using it.`);
  } else {
    console.error('Server error:', err);
  }
  process.exit(1);
});

// Graceful shutdown
process.on('SIGINT', () => {
  console.log('Received SIGINT, shutting down...');
  server.close(() => {
    console.log('Server closed.');
    process.exit(0);
  });
});
