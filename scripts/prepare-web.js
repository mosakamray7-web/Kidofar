
const fs = require('fs');
const path = require('path');

const root = path.resolve(__dirname, '..');
const out = path.join(root, 'www');

fs.rmSync(out, { recursive: true, force: true });
fs.mkdirSync(out, { recursive: true });

for (const name of [
  'index.html',
  'manifest.webmanifest',
  'sw.js'
]) {
  fs.copyFileSync(
    path.join(root, name),
    path.join(out, name)
  );
}

// Convert all channel URLs from HTTPS to HTTP
const channelsPath = path.join(root, 'channels.json');
const channels = JSON.parse(
  fs.readFileSync(channelsPath, 'utf8')
);

for (const channel of channels) {
  if (typeof channel.url === 'string') {
    channel.url = channel.url.replace(/^https:\/\//i, 'http://');
  }
}

fs.writeFileSync(
  path.join(out, 'channels.json'),
  JSON.stringify(channels, null, 2)
);

fs.cpSync(
  path.join(root, 'assets'),
  path.join(out, 'assets'),
  { recursive: true }
);

console.log('KidoFar prepared with HTTP channel URLs!');
