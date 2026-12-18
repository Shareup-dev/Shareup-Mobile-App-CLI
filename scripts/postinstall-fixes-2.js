#!/usr/bin/env node
// Safety guard: require explicit consent to mutate node_modules
if (process.env.ALLOW_RN_MUTATION !== '1') {
  console.log(
    'postinstall-fixes-2: RN mutation disabled. Set ALLOW_RN_MUTATION=1 to run.',
  );
  process.exit(0);
}
const fs = require('fs');
const path = require('path');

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
        let src = fs.readFileSync(full, 'utf8');
        const orig = src;

        // 1) Remove Flow pragma comments
        src = src.replace(/\/\*\s*@flow[^*]*\*\//g, '');
        src = src.replace(/\/\/\s*@flow.*\n/g, '\n');

        // 2) Remove 'as const' occurrences
        src = src.replace(/\s+as\s+const/g, '');

        // 3) Remove simple Flow type declarations (export type / type ... = ...;)
        src = src.replace(
          /(^|\n)\s*(export\s+)?type\s+[A-Za-z0-9_$]+\s*=([\s\S]*?)\;\s*(?=\n|$)/g,
          '\n',
        );

        // 4) Remove inline ': component(...)' annotations
        src = src.replace(/:\s*component\([^)]*\)/g, '');

        // 5) Remove object/param inline type annotations like ': { ... }' when followed by => or , or )
        src = src.replace(/:\s*\{[^}]*\}(?=\s*[,\)=])/g, '');

        // 6) Remove simple inline type annotations (: TypeName) in parameter lists and variable declarations
        // This is aggressive but limited to common identifier contexts
        src = src.replace(
          /([\w\)\]\>])\s*:\s*[A-Za-z0-9_$<>,\s\[\]\?]+(?=[,\)\s=;\n])/g,
          '$1',
        );

        // 7) Remove Flow casts using 'as $FlowFixMe' and similar
        src = src.replace(/\s+as\s+\$?FlowFixMe/g, '');
        src = src.replace(/\s+as\s+\$?[A-Za-z0-9_$<>]+/g, '');

        // 8) Remove variance/utility types like $ReadOnly<...>
        src = src.replace(/\$ReadOnly<([^>]*)>/g, '$1');

        // 9) Remove leftover 'type' annotations on exports like 'export type Props = ...' (multi-line)
        src = src.replace(/export\s+type[\s\S]*?;\n/g, '\n');

        if (src !== orig) {
          // backup
          try {
            fs.copyFileSync(full, full + '.bak');
          } catch (e) {
            // ignore
          }
          fs.writeFileSync(full, src, 'utf8');
          console.log('Patched:', full);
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

console.log('Starting conservative patches in', root);
walk(root);
console.log('Done');
