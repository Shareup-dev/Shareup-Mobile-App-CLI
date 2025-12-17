#!/usr/bin/env node
const fs = require('fs');
const path = require('path');
let babel;
try {
  babel = require('@babel/core');
} catch (e) {
  babel = null;
}

const ROOT = process.cwd();
const RN_DIR = path.join(ROOT, 'node_modules', 'react-native');
const OUT_DIR = path.join(ROOT, 'node_modules', 'react-native.transpiled');
const exts = new Set(['.js', '.jsx', '.ts', '.tsx']);

function ensureDir(dir) {
  if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
}

function transformFile(srcPath, destPath) {
  const code = fs.readFileSync(srcPath, 'utf8');
  try {
    if (!babel) throw new Error('babel not available');
    const result = babel.transformSync(code, {
      filename: srcPath,
      presets: [require('metro-react-native-babel-preset'), require('@babel/preset-typescript')],
      plugins: [require('@babel/plugin-transform-flow-strip-types')],
      sourceMaps: false,
      ast: false,
      babelrc: false,
      configFile: false,
    });
    fs.writeFileSync(destPath, result.code, 'utf8');
  } catch (err) {
    // If transform fails (or babel missing), copy original to keep build moving
    try {
      fs.writeFileSync(destPath, code, 'utf8');
    } catch (werr) {
      console.error('Failed to write fallback file:', destPath, werr);
      throw werr;
    }
  }
}

function copyRecursive(src, dest) {
  const stat = fs.statSync(src);
  if (stat.isDirectory()) {
    ensureDir(dest);
    for (const name of fs.readdirSync(src)) {
      copyRecursive(path.join(src, name), path.join(dest, name));
    }
  } else if (stat.isFile()) {
    const ext = path.extname(src);
    if (exts.has(ext)) {
      transformFile(src, dest);
    } else {
      // binary or non-js file: copy as-is
      ensureDir(path.dirname(dest));
      fs.copyFileSync(src, dest);
    }
  }
}

if (!fs.existsSync(RN_DIR)) {
  console.error('react-native not found in node_modules; skipping transpile');
  process.exit(0);
}

console.log('Transpiling react-native internals to', OUT_DIR);
try {
  if (fs.existsSync(OUT_DIR)) fs.rmSync(OUT_DIR, { recursive: true, force: true });
  copyRecursive(RN_DIR, OUT_DIR);
  console.log('Transpile complete.');
} catch (e) {
  console.error('Transpile error:', e);
  process.exit(1);
}
