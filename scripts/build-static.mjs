import { cp, mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import { basename, dirname, join, resolve } from 'node:path';

const root = process.cwd();
const distDir = resolve(root, 'dist');
const clientDir = join(distDir, 'client');
const serverDir = join(distDir, 'server');
const files = [
  'index.html',
  'app.js',
  'styles.css',
  'legal.css',
  'privacy.html',
  'parents.html',
  'offline.html',
  'manifest.webmanifest',
  'service-worker.js',
  'robots.txt',
];

if (dirname(distDir) !== resolve(root) || basename(distDir) !== 'dist') {
  throw new Error('Refusing to clean an unexpected build directory.');
}

await rm(distDir, { recursive: true, force: true });
await mkdir(clientDir, { recursive: true });
await mkdir(serverDir, { recursive: true });
await Promise.all(files.map(file => cp(join(root, file), join(clientDir, file))));
await cp(join(root, 'icons'), join(clientDir, 'icons'), { recursive: true });
await mkdir(join(distDir, '.openai'), { recursive: true });
await cp(join(root, '.openai', 'hosting.json'), join(distDir, '.openai', 'hosting.json'));

await writeFile(join(clientDir, '.nojekyll'), '');
await writeFile(join(clientDir, '404.html'), await readFile(join(root, 'offline.html'), 'utf8'));
await writeFile(
  join(clientDir, '_headers'),
  `/*
  X-Content-Type-Options: nosniff
  Referrer-Policy: strict-origin-when-cross-origin
  X-Frame-Options: DENY
  Permissions-Policy: camera=(), geolocation=(), microphone=(self)
  Content-Security-Policy: default-src 'self'; base-uri 'self'; connect-src 'self'; font-src 'self'; form-action 'self'; frame-ancestors 'none'; img-src 'self' data:; media-src 'self' blob:; object-src 'none'; script-src 'self'; style-src 'self' 'unsafe-inline'; worker-src 'self'

/api/*
  Cache-Control: no-store
  Content-Type: application/json; charset=utf-8
`,
);

await writeFile(
  join(serverDir, 'index.js'),
  `const securityHeaders = {
  "X-Content-Type-Options": "nosniff",
  "Referrer-Policy": "strict-origin-when-cross-origin",
  "X-Frame-Options": "DENY",
  "Permissions-Policy": "camera=(), geolocation=(), microphone=(self)",
  "Content-Security-Policy": "default-src 'self'; base-uri 'self'; connect-src 'self'; font-src 'self'; form-action 'self'; frame-ancestors 'none'; img-src 'self' data:; media-src 'self' blob:; object-src 'none'; script-src 'self'; style-src 'self' 'unsafe-inline'; worker-src 'self'"
};

function json(payload, status = 200) {
  const headers = new Headers(securityHeaders);
  headers.set("Content-Type", "application/json; charset=utf-8");
  headers.set("Cache-Control", "no-store");
  return new Response(JSON.stringify(payload), { status, headers });
}

const worker = {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname === "/api/health") {
      return json({ ok: true, service: "nunu-talk", ai: "story-mode" });
    }
    if (url.pathname === "/api/ai/status") {
      return json({ available: false, model: null, moderation: true, storesConversation: false });
    }
    if (url.pathname === "/api/ai/turn") {
      return json({ error: "AI is not enabled in this public beta.", code: "AI_NOT_CONFIGURED" }, 503);
    }

    const assetRequest = url.pathname === "/"
      ? new Request(new URL("/index.html", request.url), request)
      : request;
    const response = await env.ASSETS.fetch(assetRequest);
    const headers = new Headers(response.headers);
    for (const [key, value] of Object.entries(securityHeaders)) headers.set(key, value);
    return new Response(response.body, {
      status: response.status,
      statusText: response.statusText,
      headers,
    });
  },
};

export default worker;
`,
);

await writeFile(
  join(serverDir, 'wrangler.json'),
  JSON.stringify({
    name: 'nunu-talk',
    compatibility_date: '2026-07-25',
    compatibility_flags: ['nodejs_compat'],
    main: 'index.js',
    no_bundle: true,
    rules: [{ type: 'ESModule', globs: ['**/*.js', '**/*.mjs'] }],
    assets: { directory: '../client' },
    observability: { enabled: true },
  }, null, 2),
);

console.log(`Built static public beta in ${distDir}.`);
