const fs = require('fs');
const path = require('path');
const {execSync} = require('child_process');

function run(cmd) {
  try {
    return execSync(cmd, {stdio: 'pipe'}).toString().trim();
  } catch (e) {
    return null;
  }
}

const ROOT = process.cwd();
const ts = new Date().toISOString().replace(/[:.]/g, '-');
const BACKUP = path.join(ROOT, 'cleanup', 'removed', ts);
fs.mkdirSync(BACKUP, {recursive: true});

const report = {timestamp: ts, moved: [], skipped: [], errors: []};

// Patterns to search for (relative to ROOT). Exclude node_modules, .git, android, ios, cleanup
const excludeDirs = [
  'node_modules',
  '.git',
  'android',
  'ios',
  'cleanup',
  'patches',
  'build',
  'dist',
];

function shouldExclude(p) {
  return excludeDirs.some(d => p.split(path.sep).includes(d));
}

function walk(dir, cb) {
  const entries = fs.readdirSync(dir, {withFileTypes: true});
  for (const e of entries) {
    const full = path.join(dir, e.name);
    if (shouldExclude(path.relative(ROOT, full))) continue;
    cb(full, e);
    if (e.isDirectory()) walk(full, cb);
  }
}

// Collect candidates
const candidates = new Set();

// 1) Case-variant duplicates: find files/dirs with same lowercase path
const map = new Map();
walk(ROOT, (full, e) => {
  const rel = path.relative(ROOT, full);
  const key = rel.toLowerCase();
  if (!map.has(key)) map.set(key, []);
  map.get(key).push({full, rel, isDir: e.isDirectory()});
});
for (const [key, list] of map.entries()) {
  if (list.length > 1) {
    // keep the one whose rel matches lower-case exactly if exists, else first
    const keep = list.find(x => x.rel === key) || list[0];
    for (const item of list) {
      if (item.full === keep.full) continue;
      candidates.add(item.rel);
    }
  }
}

// 2) Backup/scratch files: *.bak, *.orig, *.old, *~
walk(ROOT, (full, e) => {
  if (e.isDirectory()) return;
  const rel = path.relative(ROOT, full);
  const name = path.basename(full);
  if (/\.bak$|\.orig$|\.old$/.test(name) || name.endsWith('~'))
    candidates.add(rel);
});

// 3) Common large legacy folders (heuristic): folders named 'old', 'legacy', 'backup'
walk(ROOT, (full, e) => {
  if (!e.isDirectory()) return;
  const rel = path.relative(ROOT, full);
  const name = path.basename(full).toLowerCase();
  if (['old', 'legacy', 'backup', 'backups'].includes(name))
    candidates.add(rel);
});

// Filter out very important files
const safeKeep = new Set([
  'package.json',
  'package-lock.json',
  'yarn.lock',
  'README.md',
  'LICENSE',
]);
for (const cand of Array.from(candidates)) {
  if (safeKeep.has(path.basename(cand))) {
    candidates.delete(cand);
  }
}

// Now move candidates to BACKUP using git mv when tracked
for (const rel of Array.from(candidates)) {
  const full = path.join(ROOT, rel);
  const dest = path.join(BACKUP, rel);
  try {
    fs.mkdirSync(path.dirname(dest), {recursive: true});
    // is tracked?
    const tracked =
      run(
        `git ls-files --error-unmatch -- '${rel.replace(/'/g, "'\\''")} '`,
      ) !== null;
    if (tracked) {
      run(
        `git mv --force -- '${rel.replace(/'/g, "'\\''")} ' '${path.relative(ROOT, dest).replace(/'/g, "'\\''")} '`,
      );
    } else {
      fs.renameSync(full, dest);
    }
    report.moved.push({from: rel, to: path.relative(ROOT, dest), tracked});
  } catch (e) {
    report.errors.push({file: rel, error: String(e)});
  }
}

// Save report
const rptPath = path.join(BACKUP, 'prune-report.json');
fs.writeFileSync(rptPath, JSON.stringify(report, null, 2));
console.log('Prune completed. Report:', rptPath);
console.log(JSON.stringify(report, null, 2));
