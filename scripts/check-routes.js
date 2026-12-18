const fs = require('fs');
const path = require('path');

const projectRoot = path.resolve(__dirname, '..');
const routesPath = path.join(projectRoot, 'app', 'navigation', 'routes.js');

function readFileSafe(p) {
  try {
    return fs.readFileSync(p, 'utf8');
  } catch (e) {
    return null;
  }
}

const routesContent = readFileSafe(routesPath);
if (!routesContent) {
  console.error('Could not read routes file at', routesPath);
  process.exit(2);
}

// Strip common markdown fences if present
const cleanRoutes = routesContent.replace(/```/g, '');

const objMatch = cleanRoutes.match(/Object\.freeze\(\s*\{([\s\S]*?)\}\s*\)/m);
let mapBody = objMatch ? objMatch[1] : null;
if (!mapBody) {
  // Fallback: try to extract between export default and ;
  const fallback = cleanRoutes.match(
    /export\s+default\s+Object\.freeze\(([\s\S]*)\)\s*;?/m,
  );
  mapBody = fallback ? fallback[1] : null;
}

if (!mapBody) {
  console.error('Could not parse routes object from', routesPath);
  process.exit(2);
}

const routeKeyToValue = new Map();
const routeValueSet = new Set();
const keyValRegex = /(\w+)\s*:\s*['"]([^'"\\]+)['"]/g;
let m;
while ((m = keyValRegex.exec(mapBody))) {
  const key = m[1];
  const val = m[2];
  routeKeyToValue.set(key, val);
  routeValueSet.add(val);
}

// Walk app/ for JS/TS files
function walk(dir) {
  const results = [];
  const list = fs.readdirSync(dir);
  list.forEach(file => {
    const p = path.join(dir, file);
    const stat = fs.statSync(p);
    if (stat && stat.isDirectory()) {
      results.push(...walk(p));
    } else if (/\.(js|jsx|ts|tsx)$/.test(file)) {
      results.push(p);
    }
  });
  return results;
}

const appDir = path.join(projectRoot, 'app');
if (!fs.existsSync(appDir)) {
  console.error('No app/ directory found at', appDir);
  process.exit(2);
}

const files = walk(appDir);
const navCalls = [];
// Match common navigation variable patterns to avoid matching unrelated .replace/.push calls
const navRegex =
  /(?:\bnavigation|\bprops\.navigation|this\.props\.navigation|this\.navigation|\bnav|navigationRef\.current)\.(navigate|push|replace|jumpTo)\s*\(\s*([^,\)]+)/g;
files.forEach(file => {
  const txt = fs.readFileSync(file, 'utf8');
  let match;
  while ((match = navRegex.exec(txt))) {
    const func = match[1];
    const firstArg = match[2].trim();
    const index = match.index;
    const before = txt.slice(0, index);
    const line = before.split('\n').length;
    navCalls.push({file, line, func, firstArg});
  }
});

const problems = [];
navCalls.forEach(call => {
  const {file, line, firstArg} = call;
  if (firstArg.startsWith('routes.')) {
    const parts = firstArg.split('.');
    const key = parts[1].replace(/[,\)\s]/g, '');
    if (!routeKeyToValue.has(key)) {
      problems.push({
        file,
        line,
        target: firstArg,
        reason: `routes key '${key}' not found`,
      });
    }
  } else if (/^['\"]/.test(firstArg)) {
    // string literal
    const lit = firstArg.replace(/^['\"]|['\"]$/g, '');
    if (!routeValueSet.has(lit)) {
      problems.push({
        file,
        line,
        target: firstArg,
        reason: `route value '${lit}' not found`,
      });
    }
  } else {
    // Could be variable, expression or routes[VAR]
    if (/routes\[/.test(firstArg)) {
      // Try to extract key in brackets if literal
      const br = firstArg.match(/routes\[['"]([^'"\]]+)['"]\]/);
      if (br) {
        const key = br[1];
        if (!routeKeyToValue.has(key)) {
          problems.push({
            file,
            line,
            target: firstArg,
            reason: `routes key '${key}' not found`,
          });
        }
      } else {
        // dynamic - skip
      }
    } else {
      // dynamic var/expression - skip
    }
  }
});

if (problems.length === 0) {
  console.log('OK: All navigation targets found in routes.js');
  process.exit(0);
}

console.log('Found navigation targets not defined in routes.js:');
problems.forEach(p => {
  console.log(
    `- ${path.relative(projectRoot, p.file)}:${p.line} -> ${p.target} (${p.reason})`,
  );
});
process.exit(1);
