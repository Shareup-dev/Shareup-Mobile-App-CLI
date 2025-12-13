#!/usr/bin/env node
/* migrate_components.js

Copies UI components, screens and assets from an existing ShareUp project into a newly-created React Native project.
Usage: node migrate_components.js <path-to-old-repo-root>

Behavior:
- Copies `app/components`, `app/screens`, `app/assets` from old repo to new project's `app/` directory.
- Detects case-insensitive duplicate basenames and renames duplicates by appending `_dupN`.
- Skips large build artifacts (android/app/src/main/assets/index.android.bundle, .jest-cache, node_modules)
- Logs actions to stdout and creates `migration-report.json` in the working dir.
*/

const fs = require('fs');
const path = require('path');

if (process.argv.length < 3) {
  console.error('Usage: node migrate_components.js <path-to-old-repo-root>');
  process.exit(2);
}

const oldRoot = path.resolve(process.argv[2]);
const newRoot = path.resolve(process.cwd(), 'ShareupFrontend');
const srcDirs = ['app/components', 'app/screens', 'app/assets'];

const report = { copied: [], renamed: [], skipped: [], errors: [] };

function ensureDir(p) {
  if (!fs.existsSync(p)) fs.mkdirSync(p, { recursive: true });
}

function listAllFiles(dir) {
  const res = [];
  if (!fs.existsSync(dir)) return res;
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  for (const e of entries) {
    const full = path.join(dir, e.name);
    if (e.isDirectory()) res.push(...listAllFiles(full));
    else res.push(full);
  }
  return res;
}

function detectCaseInsensitiveDuplicates(files) {
  const map = new Map();
  for (const f of files) {
    const base = path.basename(f).toLowerCase();
    if (!map.has(base)) map.set(base, []);
    map.get(base).push(f);
  }
  const dupes = [];
  for (const [k, arr] of map) if (arr.length > 1) dupes.push({ name: k, paths: arr });
  return dupes;
}

function copyWithRename(src, destDir, existingNames) {
  const base = path.basename(src);
  let target = path.join(destDir, base);
  const lower = base.toLowerCase();
  if (existingNames.has(lower)) {
    // rename
    let i = 1;
    let newBase;
    do {
      newBase = `${path.parse(base).name}_dup${i}${path.extname(base)}`;
      i++;
    } while (existingNames.has(newBase.toLowerCase()));
    target = path.join(destDir, newBase);
    existingNames.add(newBase.toLowerCase());
    report.renamed.push({ from: src, to: target });
  } else {
    existingNames.add(lower);
  }

  ensureDir(destDir);
  fs.copyFileSync(src, target);
  report.copied.push({ from: src, to: target });
}

(function main() {
  console.log('Migration helper: oldRoot=', oldRoot);
  if (!fs.existsSync(oldRoot)) {
    console.error('Old repo root not found:', oldRoot);
    process.exit(1);
  }
  if (!fs.existsSync(newRoot)) {
    console.error('New RN app folder not found at', newRoot, '\nPlease run bootstrap.sh to create the new app first.');
    process.exit(1);
  }

  for (const dir of srcDirs) {
    const source = path.join(oldRoot, dir);
    const dest = path.join(newRoot, 'app', path.basename(dir));
    console.log('\nProcessing', source, '->', dest);
    const files = listAllFiles(source).filter(f => !f.includes('node_modules') && !f.includes('.jest-cache') && !f.includes('index.android.bundle'));
    const dupes = detectCaseInsensitiveDuplicates(files.map(f => path.basename(f)));
    if (dupes.length) {
      console.warn('Found case-insensitive basename duplicates in', dir, ':');
      dupes.forEach(d => console.warn(' -', d.name, 'count=', d.paths.length));
    }
    // copy while renaming duplicates
    const existingNames = new Set();
    for (const f of files) {
      try {
        const rel = path.relative(source, f);
        const targetDir = path.join(dest, path.dirname(rel));
        copyWithRename(f, targetDir, existingNames);
      } catch (err) {
        report.errors.push({ file: f, error: String(err) });
        console.error('Error copying', f, err.message);
      }
    }
  }

  const reportPath = path.join(process.cwd(), 'migration-report.json');
  fs.writeFileSync(reportPath, JSON.stringify(report, null, 2));
  console.log('\nMigration finished. Report:', reportPath);
})();
