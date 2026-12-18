const fs = require('fs');
const path = require('path');

function walk(dir, cb) {
  const entries = fs.readdirSync(dir, {withFileTypes: true});
  for (const entry of entries) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full, cb);
    else if (entry.isFile() && full.endsWith('.js')) cb(full);
  }
}

const root = path.join(__dirname, '..');
const rnLib = path.join(root, 'node_modules', 'react-native', 'Libraries');

// Safety guard: require explicit consent to mutate node_modules
if (process.env.ALLOW_RN_MUTATION !== '1') {
  console.log(
    'fix_rn_libs: RN mutation disabled. Set ALLOW_RN_MUTATION=1 to run.',
  );
  process.exit(0);
}

if (!fs.existsSync(rnLib)) {
  console.error('react-native Libraries not found at', rnLib);
  process.exit(1);
}

console.log('Patching react-native library files under', rnLib);

walk(rnLib, file => {
  try {
    let content = fs.readFileSync(file, 'utf8');
    const original = content;
    // Replace ': component(' -> ' = ('
    content = content.replace(/:\s*component\(/g, ' = (');
    // Remove rest param types: '...props: Type' -> '...props'
    content = content.replace(
      /\.\.\.([a-zA-Z0-9_$]+)\s*:\s*[A-Za-z0-9_<>,\s\[\]\.\|?]+/g,
      '...$1',
    );
    // Remove simple typed parameters: '(arg: Type' or ', arg: Type' -> '(arg' or ', arg'
    content = content.replace(
      /([\(,]\s*[a-zA-Z0-9_$]+)\s*:\s*[A-Za-z0-9_<>,\s\[\]\.\|?]+/g,
      m => m.replace(/\s*:\s*[A-Za-z0-9_<>,\s\[\]\.\|?]+/, ''),
    );
    // Remove optional param tokens like 'arg?: Type' -> 'arg'
    content = content.replace(/([\(,]\s*[a-zA-Z0-9_$]+)\?\s*:\s*/g, '$1: ');
    // Fix occurrences where ')= ({' remained after transformations -> ')= >({' -> ')= >({' then proper arrow
    content = content.replace(/\)\s*=\s*\(\{/, ') => ({');
    content = content.replace(/\)\s*=\s*\(/g, ') => (');
    // Remove generic angle-bracket types in identifiers, e.g., HostComponent<empty> -> HostComponent
    content = content.replace(/<\s*[A-Za-z0-9_,\s<>]+\s*>/g, '');

    if (content !== original) {
      fs.writeFileSync(file, content, 'utf8');
      console.log('Patched:', file);
    }
  } catch (err) {
    // ignore
  }
});

console.log('Done patching react-native libs.');
