import { createReadStream, existsSync, statSync } from 'node:fs';
import { createServer } from 'node:http';
import { extname, join, normalize } from 'node:path';
import { generateNubiReply, getAiStatus } from './ai-service.mjs';

const root = process.cwd();
const port = Number(process.env.PORT || 4173);
const types = { '.html': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.svg': 'image/svg+xml', '.png': 'image/png', '.webmanifest': 'application/manifest+json; charset=utf-8' };
const requestBuckets = new Map();
const RATE_LIMIT = 30;
const RATE_WINDOW_MS = 10 * 60 * 1000;

function securityHeaders(contentType = 'application/json; charset=utf-8') {
  return {
    'Content-Type': contentType,
    'Cache-Control': 'no-store',
    'X-Content-Type-Options': 'nosniff',
    'Referrer-Policy': 'no-referrer',
    'Permissions-Policy': 'microphone=(self)',
  };
}

function sendJson(response, status, payload) {
  response.writeHead(status, securityHeaders());
  response.end(JSON.stringify(payload));
}

function isRateLimited(request) {
  const forwarded = request.headers['x-forwarded-for'];
  const ip = String(Array.isArray(forwarded) ? forwarded[0] : forwarded || request.socket.remoteAddress || 'local')
    .split(',')[0]
    .trim();
  const now = Date.now();
  const recent = (requestBuckets.get(ip) || []).filter(time => now - time < RATE_WINDOW_MS);
  recent.push(now);
  requestBuckets.set(ip, recent);
  return recent.length > RATE_LIMIT;
}

function readJson(request, maxBytes = 12_000) {
  return new Promise((resolve, reject) => {
    let raw = '';
    let tooLarge = false;
    request.setEncoding('utf8');
    request.on('data', chunk => {
      if (tooLarge) return;
      raw += chunk;
      if (Buffer.byteLength(raw, 'utf8') > maxBytes) {
        tooLarge = true;
        raw = '';
      }
    });
    request.on('end', () => {
      if (tooLarge) {
        const error = new Error('Request is too large');
        error.code = 'REQUEST_TOO_LARGE';
        reject(error);
        return;
      }
      try {
        resolve(raw ? JSON.parse(raw) : {});
      } catch {
        const error = new Error('Invalid JSON');
        error.code = 'INVALID_JSON';
        reject(error);
      }
    });
    request.on('error', reject);
  });
}

async function handleAiTurn(request, response) {
  if (request.method !== 'POST') {
    sendJson(response, 405, { error: 'Method not allowed' });
    return;
  }
  if (request.headers['x-nunu-guardian-consent'] !== 'confirmed') {
    sendJson(response, 403, { error: 'Guardian confirmation is required' });
    return;
  }
  if (Number(request.headers['content-length'] || 0) > 12_000) {
    request.resume();
    sendJson(response, 413, { error: 'Request is too large' });
    return;
  }
  if (isRateLimited(request)) {
    sendJson(response, 429, { error: 'Please take a short conversation break and try again later.' });
    return;
  }
  try {
    const payload = await readJson(request);
    const result = await generateNubiReply(payload);
    sendJson(response, 200, result);
  } catch (error) {
    const code = error?.code || 'AI_REQUEST_FAILED';
    const status = code === 'AI_NOT_CONFIGURED' ? 503
      : code === 'INVALID_MESSAGE' || code === 'INVALID_JSON' ? 400
      : code === 'REQUEST_TOO_LARGE' ? 413
      : 502;
    console.error(`NUNU AI error: ${code}`);
    sendJson(response, status, {
      error: status === 502 ? 'NUBI could not answer right now.' : error.message,
      code,
    });
  }
}

createServer(async (request, response) => {
  const pathname = request.url.split('?')[0];
  if (pathname === '/api/health') {
    const ai = getAiStatus();
    sendJson(response, 200, {
      ok: true,
      service: 'nunu-talk',
      ai: ai.available ? 'ready' : 'story-mode',
    });
    return;
  }
  if (pathname === '/api/ai/status') {
    sendJson(response, 200, getAiStatus());
    return;
  }
  if (pathname === '/api/ai/turn') {
    await handleAiTurn(request, response);
    return;
  }
  const requestedPath = pathname === '/' ? '/index.html' : pathname;
  const safePath = normalize(requestedPath).replace(/^(\.\.[/\\])+/, '');
  const filePath = join(root, safePath);
  if (!existsSync(filePath) || !statSync(filePath).isFile()) {
    response.writeHead(404);
    response.end('Not found');
    return;
  }
  response.writeHead(200, {...securityHeaders(types[extname(filePath)] || 'application/octet-stream'),'Cache-Control':'no-cache'});
  createReadStream(filePath).pipe(response);
}).listen(port, '127.0.0.1', () => console.log(`NUNU Talk: http://127.0.0.1:${port}`));
