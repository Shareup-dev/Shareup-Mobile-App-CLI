const fs = require('fs');
const path = require('path');

const root = path.resolve(__dirname, '..');
const walk = dir => {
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
const importRegex =
  /import\s+[^'";]+['"](\.\/.+?|\.\/.+?|\.\/.+?|\.\.\/[^'\"]+)['"]/g;
const missing = new Set();

const resolveImport = (fromFile, imp) => {
  const base = path.resolve(path.dirname(fromFile), imp);
  const candidates = [
    base,
    base + '.js',
    base + '.jsx',
    base + '.ts',
    base + '.tsx',
    path.join(base, 'index.js'),
    path.join(base, 'index.jsx'),
    path.join(base, 'index.ts'),
    path.join(base, 'index.tsx'),
  ];
  for (const c of candidates) if (fs.existsSync(c)) return c;
  return null;
};

for (const file of files) {
  const content = fs.readFileSync(file, 'utf8');
  let m;
  while ((m = importRegex.exec(content)) !== null) {
    const imp = m[1];
    if (!imp.startsWith('.') && !imp.startsWith('..')) continue;
    const resolved = resolveImport(file, imp);
    if (!resolved) missing.add(`${file} -> ${imp}`);
  }
}

if (missing.size === 0) {
  console.log('No missing relative imports found.');
  process.exit(0);
}

console.log('Missing relative imports:');
for (const p of Array.from(missing).sort()) console.log(p);
process.exit(0);
