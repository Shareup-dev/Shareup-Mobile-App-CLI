#!/usr/bin/env node
const fs = require('fs');
const path = require('path');
const babel = require('@babel/core');

const root = path.join(
  __dirname,
  '..',
  'node_modules',
  'react-native',
  'Libraries',
);

function walk(dir) {
  const entries = fs.readdirSync(dir, {withFileTypes: true});
  for (const ent of entries) {
    const full = path.join(dir, ent.name);
    if (ent.isDirectory()) {
      walk(full);
    } else if (ent.isFile() && full.endsWith('.js')) {
      try {
        const src = fs.readFileSync(full, 'utf8');
        const out = babel.transformSync(src, {
          filename: full,
          generatorOpts: {comments: true, retainLines: true},
          plugins: ['@babel/plugin-transform-flow-strip-types'],
          parserOpts: {
            // Use Flow parser plugins only to avoid combining Flow and TypeScript
            plugins: [
              'jsx',
              'classProperties',
              'classPrivateProperties',
              'classPrivateMethods',
              'optionalChaining',
              'nullishCoalescingOperator',
              'flow',
            ],
          },
        });

        if (out && out.code && out.code !== src) {
          fs.writeFileSync(full, out.code, 'utf8');
          console.log('Stripped/types-compiled:', full);
        }
      } catch (err) {
        console.error('Failed:', full, err && err.message ? err.message : err);
      }
    }
  }
}

if (!fs.existsSync(root)) {
  console.error('react-native/Libraries not found at', root);
  process.exit(1);
}

walk(root);
console.log('Done');
