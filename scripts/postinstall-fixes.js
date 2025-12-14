const fs = require('fs');
const path = require('path');

const target = path.join(__dirname, '..', 'node_modules', 'react-native', 'jest', 'mock.js');

try {
  if (fs.existsSync(target)) {
    const original = fs.readFileSync(target, 'utf8');
    const fixed = original.replace(/\(ref as string\)/g, 'String(ref)');
    if (fixed !== original) {
      fs.writeFileSync(target, fixed, 'utf8');
      console.log('Applied postinstall fix to react-native/jest/mock.js');
    } else {
      console.log('No changes required for react-native/jest/mock.js');
    }
  } else {
    console.log('Target file not found, skipping postinstall fixes:', target);
  }
} catch (err) {
  console.error('Error applying postinstall fixes:', err);
  process.exit(0);
}
