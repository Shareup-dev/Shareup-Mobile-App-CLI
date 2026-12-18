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
  if (!fs.existsSync(dir)) fs.mkdirSync(dir, {recursive: true});
}

function transformFile(srcPath, destPath) {
  const code = fs.readFileSync(srcPath, 'utf8');
  try {
    if (!babel) throw new Error('babel not available');
    const ext = path.extname(srcPath).toLowerCase();
    // Use TypeScript preset only for .ts/.tsx files; use metro preset + flow-strip for .js/.jsx
    const isTs = ext === '.ts' || ext === '.tsx';
    const opts = {
      filename: srcPath,
      sourceMaps: false,
      ast: false,
      babelrc: false,
      configFile: false,
    };
    if (isTs) {
      opts.presets = [
        require('@babel/preset-typescript'),
        require('metro-react-native-babel-preset'),
      ];
      opts.plugins = [
        require('@babel/plugin-proposal-class-properties'),
        require('@babel/plugin-proposal-private-methods'),
        require('@babel/plugin-transform-private-methods'),
        require('@babel/plugin-transform-export-namespace-from'),
        require('@babel/plugin-transform-export-default-from'),
      ];
      opts.parserOpts = {
        plugins: [
          'typescript',
          'jsx',
          'classPrivateMethods',
          'classPrivateProperties',
          'decorators-legacy',
          'optionalChaining',
          'nullishCoalescingOperator',
        ],
      };
    } else {
      opts.presets = [require('metro-react-native-babel-preset')];
      opts.plugins = [
        require('@babel/plugin-transform-flow-strip-types'),
        require('@babel/plugin-proposal-class-properties'),
        require('@babel/plugin-proposal-private-methods'),
        require('@babel/plugin-transform-private-methods'),
        require('@babel/plugin-transform-export-namespace-from'),
        require('@babel/plugin-transform-export-default-from'),
      ];
      // ensure parser accepts Flow and modern JS syntax used in RN
      opts.parserOpts = {
        plugins: [
          'flow',
          'flowComments',
          'jsx',
          'classPrivateMethods',
          'classPrivateProperties',
          'decorators-legacy',
          'exportNamespaceFrom',
          'exportDefaultFrom',
          'optionalChaining',
          'nullishCoalescingOperator',
          'dynamicImport',
          'numericSeparator',
          'topLevelAwait',
        ],
      };
    }
    const result = babel.transformSync(code, opts);
    fs.writeFileSync(destPath, result.code, 'utf8');
  } catch (err) {
    // If transform fails (or babel missing), log and copy original to keep build moving
    console.error(
      'Transform failed for',
      srcPath,
      '-',
      err && err.message ? err.message : err,
    );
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
    // Skip TypeScript declaration files and some RN internal folders that shouldn't be transformed
    const rel = path.relative(RN_DIR, src).replace(/\\/g, '/');
    if (
      src.endsWith('.d.ts') ||
      rel.includes('/jest/') ||
      rel.includes('/types_generated/') ||
      rel.includes('/node_modules/') ||
      rel.includes('/__tests__/') ||
      rel.includes('/types/') ||
      rel.includes('/src/')
    ) {
      ensureDir(path.dirname(dest));
      fs.copyFileSync(src, dest);
      return;
    }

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
  if (fs.existsSync(OUT_DIR))
    fs.rmSync(OUT_DIR, {recursive: true, force: true});
  copyRecursive(RN_DIR, OUT_DIR);
  console.log('Transpile complete.');
} catch (e) {
  console.error('Transpile error:', e);
  process.exit(1);
}
