const fs = require('fs');
const path = require('path');

const eslintJsonPath = process.argv[2] || '/tmp/eslint_full.json';
if (!fs.existsSync(eslintJsonPath)) {
  console.error('ESLint JSON file not found:', eslintJsonPath);
  process.exit(2);
}

const data = JSON.parse(fs.readFileSync(eslintJsonPath, 'utf8'));

// Group messages per file
const fileMap = new Map();
for (const file of data) {
  if (!file.messages || file.messages.length === 0) continue;
  for (const m of file.messages) {
    if (!fileMap.has(file.filePath)) fileMap.set(file.filePath, []);
    fileMap.get(file.filePath).push({...m});
  }
}

let totalEdits = 0;
for (const [filePath, msgs] of fileMap.entries()) {
  let text;
  try {
    text = fs.readFileSync(filePath, 'utf8');
  } catch (e) {
    console.warn('Could not read', filePath, e.message);
    continue;
  }
  const lines = text.split(/\r?\n/);
  let edited = false;

  // Sort messages by line descending to avoid shifting positions
  msgs.sort(
    (a, b) =>
      (b.line || 0) - (a.line || 0) || (b.column || 0) - (a.column || 0),
  );

  for (const m of msgs) {
    if (m.ruleId !== 'no-unused-vars' && m.ruleId !== 'no-unused-vars')
      continue;
    const lineIdx = (m.line || 1) - 1;
    if (lineIdx < 0 || lineIdx >= lines.length) continue;
    const line = lines[lineIdx];
    // Case 1: import specifier unused - try to remove the specifier from import line
    // e.g. import { Foo, Bar } from 'x'; message says 'Foo' is defined but never used
    const match =
      /'([^']+)' is defined but never used|"([^"]+)" is defined but never used/.exec(
        m.message,
      );
    let ident = null;
    // Fallback: try to extract quoted identifier
    const q = m.message.match(/'([A-Za-z0-9_\$]+)' is defined but never used/);
    if (q) ident = q[1];
    else {
      const q2 = m.message.match(
        /"([A-Za-z0-9_\$]+)" is defined but never used/,
      );
      if (q2) ident = q2[1];
    }
    if (!ident) {
      // try a generic word at column
      const col = (m.column || 1) - 1;
      const tokenMatch = line.slice(col).match(/^\s*([A-Za-z0-9_\$]+)/);
      if (tokenMatch) ident = tokenMatch[1];
    }
    if (!ident) continue;

    // If import line
    if (/^\s*import\s/.test(line)) {
      // Attempt to remove the specifier from the braces
      const newLine = line
        .replace(new RegExp('(,?\s*' + ident + '\s*,?)'), s => {
          // if it's the only specifier, remove entire braces content
          return ',';
        })
        .replace(/\{\s*\,\s*\}/, '{}')
        .replace(/\{\s*\}/, '');
      // More conservative: if specifier exists in braces, remove the word and any trailing comma
      if (newLine !== line) {
        lines[lineIdx] = newLine.replace(/,\s*,/, ',').replace(/\{\s*\}/, '');
        edited = true;
        totalEdits++;
        continue;
      }
    }

    // Otherwise, try to prefix the identifier at declaration site with underscore
    // Find the identifier in the line and prefix with _ if not already prefixed
    const idRegex = new RegExp('\\b' + ident + '\\b');
    if (idRegex.test(line) && !new RegExp('\\b_' + ident + '\\b').test(line)) {
      // Avoid changing function names or exports: only change var/let/const or param patterns
      if (
        /\b(const|let|var)\b/.test(line) ||
        /^[\s\(]*[A-Za-z0-9_\$\s,]*\b=\b/.test(line) ||
        /function\s+/.test(line)
      ) {
        // Replace only the specific identifier occurrence
        lines[lineIdx] = line.replace(idRegex, '_' + ident);
        edited = true;
        totalEdits++;
        continue;
      }
      // For parameter lists or arrow params, prefix in place
      lines[lineIdx] = line.replace(idRegex, '_' + ident);
      edited = true;
      totalEdits++;
    }
  }

  if (edited) {
    try {
      fs.writeFileSync(filePath, lines.join('\n'), 'utf8');
      console.log('Edited', filePath);
    } catch (e) {
      console.error('Failed to write', filePath, e.message);
    }
  }
}

console.log('Auto-fix script finished. Total edits:', totalEdits);
process.exit(0);
