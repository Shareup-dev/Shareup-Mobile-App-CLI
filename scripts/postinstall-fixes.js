const fs = require('fs');
const path = require('path');

function applyFix(filePath, replacer, description) {
  try {
    if (fs.existsSync(filePath)) {
      const original = fs.readFileSync(filePath, 'utf8');
      let fixed;
      if (typeof replacer === 'function') {
        fixed = replacer(original);
      } else {
        fixed = original.replace(replacer, '');
      }
      if (fixed !== original) {
        fs.writeFileSync(filePath, fixed, 'utf8');
        console.log(`Applied postinstall fix to ${description}`);
      } else {
        console.log(`No changes required for ${description}`);
      }
    } else {
      console.log('Target file not found, skipping:', filePath);
    }
  } catch (err) {
    console.error(`Error applying postinstall fix to ${description}:`, err.message || err);
  }
}

const root = path.join(__dirname, '..');

// Fix jest mock issue: (ref as string) -> String(ref)
applyFix(
  path.join(root, 'node_modules', 'react-native', 'jest', 'mock.js'),
  function (original) {
    return original.replace(/\(ref as string\)/g, 'String(ref)');
  },
  'react-native/jest/mock.js',
);

// Fix Flow/TS assertion in react-native index which breaks Metro/Babel parsing
applyFix(
  path.join(root, 'node_modules', 'react-native', 'index.js'),
  function (original) {
    return original.replace(/\}\s+as\s+ReactNativePublicAPI;/g, '};');
  },
  'react-native/index.js',
);

// Additional future fixes can be added here

// Recursive replacement helper for react-native library files
function replaceInReactNativeLibs(globDir, regex, replacement, description) {
  const walk = (dir) => {
    const entries = fs.readdirSync(dir, { withFileTypes: true });
    for (const entry of entries) {
      const full = path.join(dir, entry.name);
      if (entry.isDirectory()) {
        walk(full);
      } else if (entry.isFile() && full.endsWith('.js')) {
        try {
          const content = fs.readFileSync(full, 'utf8');
          if (regex.test(content)) {
            const fixed = content.replace(regex, replacement);
            fs.writeFileSync(full, fixed, 'utf8');
            console.log(`Patched ${description}: ${full}`);
          }
        } catch (err) {
          // ignore individual file errors
        }
      }
    }
  };

  const dir = path.join(root, 'node_modules', 'react-native', globDir);
  if (fs.existsSync(dir)) {
    walk(dir);
  }
}

// Some react-native library files include Flow/TS-like inline annotations that break Metro parsing in this environment.
// Apply conservative replacements to normalize common patterns.
replaceInReactNativeLibs('Libraries', /:\s*component\(/g, ' = (', 'react-native/Libraries :component( -> = ( replacement');

// Remove inline Flow/TypeScript parameter type annotations like "...props: Type" -> "...props"
replaceInReactNativeLibs(
  'Libraries',
  /\.\.\.([a-zA-Z0-9_$]+)\s*:\s*[A-Za-z0-9_<>,\s\[\]\.|?]+/g,
  '...$1',
  'react-native/Libraries rest param type removal',
);

// Remove simple typed parameters in function signatures: "arg: Type" -> "arg"
replaceInReactNativeLibs(
  'Libraries',
  /([\(,]\s*[a-zA-Z0-9_$]+)\s*:\s*[A-Za-z0-9_<>,\s\[\]\.|?]+/g,
  (m) => m.replace(/\s*:\s*[A-Za-z0-9_<>,\s\[\]\.|?]+/, ''),
  'react-native/Libraries param type removal',
);

// Strip TypeScript/Flow generic type arguments in identifiers: e.g. HostComponent<empty> -> HostComponent
replaceInReactNativeLibs(
  'Libraries',
  /<\s*[A-Za-z0-9_,\s<>]+\s*>/g,
  '',
  'react-native/Libraries generic angle-brackets removal',
);
