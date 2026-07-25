import { readFile } from 'node:fs/promises';

const checks = [
  ['app.js', ["fetch('/api", "register('/service-worker"]],
  ['manifest.webmanifest', ['"src": "/icons', '"start_url": "/"', '"scope": "/"']],
  ['privacy.html', ['href="/"']],
  ['parents.html', ['href="/"']],
];

for (const [file, forbiddenPatterns] of checks) {
  const content = await readFile(file, 'utf8');
  for (const pattern of forbiddenPatterns) {
    if (content.includes(pattern)) {
      throw new Error(`${file} still contains a Pages-incompatible path: ${pattern}`);
    }
  }
}

JSON.parse(await readFile('manifest.webmanifest', 'utf8'));
console.log('GitHub Pages path audit: PASS');

