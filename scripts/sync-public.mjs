import { cp, mkdir } from 'node:fs/promises';
import { join } from 'node:path';

const root = process.cwd();
const publicDir = join(root, 'public');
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

await mkdir(publicDir, { recursive: true });
await Promise.all(files.map(file => cp(join(root, file), join(publicDir, file))));
await cp(join(root, 'icons'), join(publicDir, 'icons'), { recursive: true });

console.log(`Synced ${files.length} public files and icons.`);

