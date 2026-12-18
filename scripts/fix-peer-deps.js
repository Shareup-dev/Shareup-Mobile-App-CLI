#!/usr/bin/env node
const fs = require('fs');
const path = require('path');

const fixes = [
  {name: 'react-native-fast-image', peerReact: '^17 || ^18 || ^19'},
  {
    name: 'react-native-flipper',
    peerReact: '^16.8.0 || ^17.0.0 || ^18.0.0 || ^19.0.0',
  },
  {name: 'react-native-reanimated', peerReact: '^17 || ^18 || ^19'},
  {name: 'react-native-vector-icons', peerReact: '^17 || ^18 || ^19'},
  {name: 'react-native-paper', peerReact: '^17 || ^18 || ^19'},
];

let changed = false;
for (const fix of fixes) {
  const pkgPath = path.join(
    process.cwd(),
    'node_modules',
    fix.name,
    'package.json',
  );
  try {
    if (!fs.existsSync(pkgPath)) {
      console.warn(`Package not installed, skipping: ${fix.name}`);
      continue;
    }
    const raw = fs.readFileSync(pkgPath, 'utf8');
    const pkg = JSON.parse(raw);
    pkg.peerDependencies = pkg.peerDependencies || {};
    const current = pkg.peerDependencies.react;
    if (current && current.includes('19')) {
      console.log(`peerDependencies.react already allows 19 for ${fix.name}`);
      continue;
    }
    pkg.peerDependencies.react = fix.peerReact;
    fs.writeFileSync(pkgPath, JSON.stringify(pkg, null, 2) + '\n');
    console.log(`Patched peerDependencies.react for ${fix.name}`);
    changed = true;
  } catch (err) {
    console.error(`Failed to patch ${fix.name}:`, err.message);
  }
}
if (!changed) {
  console.log('No peer-dep patches applied.');
}

// idempotent: safe to run multiple times
