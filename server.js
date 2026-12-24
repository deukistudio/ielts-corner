const http = require('http');
const fs = require('fs');
const path = require('path');
const dashboard = require('./lib/dashboard');

const port = Number(process.env.PORT) || 4173;
const root = __dirname;
const attempts = [];
const publicFiles = new Set([
  '/index.html',
  '/styles.css',
  '/app.js',
  '/practice-book-art.svg',
  '/progress-sunflowers.png'
]);

const mimeTypes = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png'
};

function sendJson(response, status, payload) {
  response.writeHead(status, { 'Content-Type': 'application/json; charset=utf-8' });
  response.end(JSON.stringify(payload));
}

function serveFile(response, pathname) {
  const requested = pathname === '/' ? '/index.html' : pathname;
  if (!publicFiles.has(requested)) {
    response.writeHead(404);
    response.end('Not found');
    return;
  }
  const safePath = path.join(root, requested.slice(1));

  fs.readFile(safePath, (error, data) => {
    if (error) {
      response.writeHead(404);
      response.end('Not found');
      return;
    }
    response.writeHead(200, { 'Content-Type': mimeTypes[path.extname(safePath)] || 'application/octet-stream' });
    response.end(data);
  });
}

const server = http.createServer((request, response) => {
  const url = new URL(request.url, `http://${request.headers.host}`);

  if (url.pathname === '/api/health') {
    sendJson(response, 200, { status: 'ok', service: 'ielts-farmer-prototype' });
    return;
  }

  if (url.pathname === '/api/today' && request.method === 'GET') {
    sendJson(response, 200, dashboard);
    return;
  }

  if (url.pathname === '/api/attempts' && request.method === 'POST') {
    let body = '';
    request.on('data', (chunk) => { body += chunk; });
    request.on('end', () => {
      let attempt = {};
      try {
        attempt = JSON.parse(body || '{}');
      } catch {
        sendJson(response, 400, { error: 'Invalid JSON' });
        return;
      }
      const savedAttempt = { id: `attempt-${Date.now()}`, createdAt: new Date().toISOString(), ...attempt };
      attempts.push(savedAttempt);
      sendJson(response, 201, { attempt: savedAttempt, nextAction: 'review-mistake' });
    });
    return;
  }

  serveFile(response, url.pathname);
});

server.listen(port, () => {
  console.log(`IELTS Farmer is running at http://localhost:${port}`);
});
