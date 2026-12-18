const fs = require('fs');
const path = require('path');

const root = path.join(process.cwd(), 'node_modules', 'react-native');

// Safety guard: require explicit consent to mutate node_modules
if (process.env.ALLOW_RN_MUTATION !== '1') {
  console.log(
    'strip-react-native-ts-assertions: RN mutation disabled. Set ALLOW_RN_MUTATION=1 to run.',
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
        const src = fs.readFileSync(full, 'utf8');
        let out = src;

        // Backup original
        if (!fs.existsSync(full + '.bak'))
          fs.writeFileSync(full + '.bak', src, 'utf8');

        // Remove patterns like ") as Type;" -> ");"
        out = out.replace(/\)\s*as\s*[A-Za-z0-9_<>\[\]\\.,\s]+;/g, ') ;');

        // Replace " as const" occurrences
        out = out.replace(/\s+as\s+const/g, '');

        // Remove trailing ` as Type` before semicolon e.g. "} as Foo;" -> "};"
        out = out.replace(/\}\s*as\s*[A-Za-z0-9_<>\[\]\\.,\s]+;/g, '};');

        // Replace other ` as Type` occurrences followed by semicolon
        out = out.replace(/\s+as\s+[A-Za-z0-9_<>\[\]\\.,\s]+;/g, ';');

        // Replace ` as Type` occurrences not immediately followed by semicolon (e.g. before comma or ) )
        out = out.replace(/\s+as\s+[A-Za-z0-9_<>\[\]\\.,\s]+(?=[,)])/g, '');

        if (out !== src) {
          fs.writeFileSync(full, out, 'utf8');
          console.log('Patched:', full);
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
console.log('Done.');
