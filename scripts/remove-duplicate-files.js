const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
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
const BACKUP = path.join(ROOT, 'cleanup', 'removed', ts, 'duplicates');
fs.mkdirSync(BACKUP, {recursive: true});

const map = new Map();

function sha1(file) {
  const data = fs.readFileSync(file);
  return crypto.createHash('sha1').update(data).digest('hex');
}

function walk(dir) {
  const entries = fs.readdirSync(dir, {withFileTypes: true});
  for (const e of entries) {
    const full = path.join(dir, e.name);
    if (full.includes(path.sep + 'node_modules' + path.sep)) continue;
    if (full.includes(path.sep + '.git' + path.sep)) continue;
    if (full.includes(path.sep + 'cleanup' + path.sep)) continue;
    if (e.isDirectory()) walk(full);
    else {
      try {
        const hash = sha1(full);
        if (!map.has(hash)) map.set(hash, []);
        map.get(hash).push(full);
      } catch (err) {
        // skip unreadable
      }
    }
  }
}

walk(ROOT);

const report = {timestamp: ts, removed: []};
for (const [hash, files] of map.entries()) {
  if (files.length <= 1) continue;
  // sort files to keep preferred one: prefer ones under app/ then shorter path
  files.sort((a, b) => {
    const aPref = a.includes(path.join('app', path.sep)) ? 0 : 1;
    const bPref = b.includes(path.join('app', path.sep)) ? 0 : 1;
    if (aPref !== bPref) return aPref - bPref;
    return a.length - b.length;
  });
  const keeper = files[0];
  const duplicates = files.slice(1);
  for (const dup of duplicates) {
    const rel = path.relative(ROOT, dup);
    const dest = path.join(BACKUP, rel);
    try {
      fs.mkdirSync(path.dirname(dest), {recursive: true});
      // if tracked, use git rm --cached? We'll move the file and git rm it
      const tracked =
        run(
          `git ls-files --error-unmatch -- '${rel.replace(/'/g, "'\\''")} '`,
        ) !== null;
      if (tracked) {
        // move file to backup dest and git rm
        fs.renameSync(dup, dest);
        run(`git rm --cached -- '${rel.replace(/'/g, "'\\''")} '`);
        report.removed.push({
          from: rel,
          to: path.relative(ROOT, dest),
          tracked: true,
        });
      } else {
        fs.renameSync(dup, dest);
        report.removed.push({
          from: rel,
          to: path.relative(ROOT, dest),
          tracked: false,
        });
      }
    } catch (e) {
      // log error
      report.removed.push({from: rel, error: String(e)});
    }
  }
}

const rptPath = path.join(BACKUP, 'duplicates-report.json');
fs.writeFileSync(rptPath, JSON.stringify(report, null, 2));
console.log('Duplicates removal completed. Report:', rptPath);
console.log(JSON.stringify(report, null, 2));
