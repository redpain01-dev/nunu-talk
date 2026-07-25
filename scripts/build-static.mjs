import { cp, mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import { basename, dirname, join, resolve } from 'node:path';

const root = process.cwd();
const distDir = resolve(root, 'dist');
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
await mkdir(distDir, { recursive: true });
await Promise.all(files.map(file => cp(join(root, file), join(distDir, file))));
await cp(join(root, 'icons'), join(distDir, 'icons'), { recursive: true });

await mkdir(join(distDir, 'api', 'ai'), { recursive: true });
await writeFile(
  join(distDir, 'api', 'health'),
  JSON.stringify({ ok: true, service: 'nunu-talk', ai: 'story-mode' }),
);
await writeFile(
  join(distDir, 'api', 'ai', 'status'),
  JSON.stringify({
    available: false,
    model: null,
    moderation: true,
    storesConversation: false,
  }),
);
await writeFile(join(distDir, '.nojekyll'), '');
await writeFile(join(distDir, '404.html'), await readFile(join(root, 'offline.html'), 'utf8'));
await writeFile(
  join(distDir, '_headers'),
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

console.log(`Built static public beta in ${distDir}.`);

