const fs = require('fs');
const path = require('path');

const b64 =
  'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR4nGNgYAAAAAMAAWgmWQ0AAAAASUVORK5CYII=';
const out = process.argv[2];
if (!out) {
  console.error('Usage: node create-png.js <output-path>');
  process.exit(2);
}
const outPath = path.resolve(__dirname, '..', out);
fs.mkdirSync(path.dirname(outPath), {recursive: true});
fs.writeFileSync(outPath, Buffer.from(b64, 'base64'));
console.log('Wrote PNG:', outPath);
