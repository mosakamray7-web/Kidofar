const fs = require('fs');
const path = require('path');

const root = path.resolve(__dirname, '..');
const out = path.join(root, 'www');

fs.rmSync(out, { recursive: true, force: true });
fs.mkdirSync(out, { recursive: true });

for (const name of [
  'index.html',
  'channels.json',
  'manifest.webmanifest',
  'sw.js'
]) {
  fs.copyFileSync(
    path.join(root, name),
    path.join(out, name)
  );
}

fs.cpSync(
  path.join(root, 'assets'),
  path.join(out, 'assets'),
  { recursive: true }
);

console.log('KidoFar files prepared successfully!');
