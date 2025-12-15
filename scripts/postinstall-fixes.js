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
