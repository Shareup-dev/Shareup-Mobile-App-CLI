const fs = require('fs');
const path = require('path');

const root = path.resolve(__dirname, '..');
const walk = (dir) => {
  const results = [];
  for (const f of fs.readdirSync(dir)) {
    const p = path.join(dir, f);
    const stat = fs.statSync(p);
    if (stat.isDirectory()) {
      results.push(...walk(p));
    } else if (/\.(js|jsx|ts|tsx)$/.test(f)) {
      results.push(p);
    }
  }
  return results;
};

const files = walk(path.join(root, 'app'));
const assetRegex = /require\((['\"])(.+?\.(png|jpg|jpeg|gif|svg|ttf|woff2?))\1\)/g;
const missing = new Set();

for (const file of files) {
  const content = fs.readFileSync(file, 'utf8');
  let m;
  while ((m = assetRegex.exec(content)) !== null) {
    const rel = m[2];
    const assetPath = path.resolve(path.dirname(file), rel);
    if (!fs.existsSync(assetPath)) missing.add(assetPath);
  }
}

if (missing.size === 0) {
  console.log('No missing asset files found.');
  process.exit(0);
}

console.log('Missing asset files:');
for (const p of Array.from(missing).sort()) console.log(p);
process.exit(0);
