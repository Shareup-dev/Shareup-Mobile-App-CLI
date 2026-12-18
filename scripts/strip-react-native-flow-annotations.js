const fs = require('fs');
const path = require('path');

const root = path.join(process.cwd(), 'node_modules', 'react-native');

// Safety guard: require explicit consent to mutate node_modules
if (process.env.ALLOW_RN_MUTATION !== '1') {
  console.log(
    'strip-react-native-flow-annotations: RN mutation disabled. Set ALLOW_RN_MUTATION=1 to run.',
  );
  process.exit(0);
}

function walk(dir) {
  const entries = fs.readdirSync(dir, {withFileTypes: true});
  for (const e of entries) {
    const full = path.join(dir, e.name);
    if (e.isDirectory()) {
      walk(full);
    } else if (/\.js$/.test(e.name)) {
      try {
        let src = fs.readFileSync(full, 'utf8');
        let out = src;

        // Backup original if not already backed up
        if (!fs.existsSync(full + '.bak'))
          fs.writeFileSync(full + '.bak', src, 'utf8');

        // Remove Flow pragmas
        out = out.replace(/\/\*\s*@flow[^*]*\*\//g, '');
        out = out.replace(/\/\/\s*@flow.*\n/g, '\n');

        // Remove import type / export type lines
        out = out.replace(/^\s*(import|export)\s+type[^;]*;\s*$/gm, '');

        // Remove type/opaque type declarations
        out = out.replace(/^\s*(opaque\s+type|type)\s+[^=;]*=[^;]*;\s*$/gm, '');

        // Remove FlowFixMe comments
        out = out.replace(/\/\/\s*\$FlowFixMe[^\n]*\n/g, '\n');

        // Aggressively remove simple type annotations like `: Type` before , ) ; = >
        out = out.replace(
          /\s*:\s*[A-Za-z0-9_<>\[\]\\.,\s\|&?]+(?=[,\)\];=>;=])/g,
          '',
        );

        // Also handle pattern before semicolon
        out = out.replace(/\s*:\s*[A-Za-z0-9_<>\[\]\\.,\s\|&?]+;/g, ';');

        if (out !== src) {
          fs.writeFileSync(full, out, 'utf8');
          console.log('Stripped Flow types:', full);
        }
      } catch (err) {
        console.error('Error processing', full, err && err.message);
      }
    }
  }
}

if (!fs.existsSync(root)) {
  console.error('react-native package not found at', root);
  process.exit(1);
}

walk(root);
console.log('Done');
