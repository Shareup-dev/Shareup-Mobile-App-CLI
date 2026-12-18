const fs = require('fs');
const path = require('path');

const src = path.join(__dirname, '..', 'patches', 'react-native_jest_mock.js');
const dest = path.join(
  __dirname,
  '..',
  'node_modules',
  'react-native',
  'jest',
  'mock.js',
);

try {
  if (!fs.existsSync(src)) {
    console.error('Source mock not found:', src);
    process.exit(1);
  }
  fs.mkdirSync(path.dirname(dest), {recursive: true});
  fs.copyFileSync(src, dest);
  console.log('Applied react-native jest mock to', dest);
} catch (e) {
  console.error('Failed to apply react-native mock:', e);
  process.exit(1);
}
