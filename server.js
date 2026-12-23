const http = require('http');
const fs = require('fs');
const path = require('path');

const port = Number(process.env.PORT) || 4173;
const root = __dirname;
const attempts = [];

const mimeTypes = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml'
};

const dashboard = {
  learner: { name: 'Mina', targetBand: 7.5, currentBand: 6.5, streak: 12 },
  today: { minutes: 42, completed: 1, total: 3 },
  tasks: [
    { id: 'shadowing', type: 'Listening', title: 'Shadow a real conversation', minutes: 12, level: 'Warm-up', icon: 'waveform', accent: 'mint' },
    { id: 'paraphrase', type: 'Reading', title: 'Paraphrase like a Band 7', minutes: 15, level: 'Core skill', icon: 'book', accent: 'yellow' },
    { id: 'collocations', type: 'Vocabulary', title: 'Build stronger word partners', minutes: 15, level: 'Quick win', icon: 'spark', accent: 'lilac' }
  ]
};

function sendJson(response, status, payload) {
  response.writeHead(status, { 'Content-Type': 'application/json; charset=utf-8' });
  response.end(JSON.stringify(payload));
}

function serveFile(response, pathname) {
  const requested = pathname === '/' ? '/index.html' : pathname;
  const safePath = path.normalize(path.join(root, requested));
  if (!safePath.startsWith(root)) {
    response.writeHead(403);
    response.end('Forbidden');
    return;
  }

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
