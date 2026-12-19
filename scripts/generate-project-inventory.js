const fs = require('fs');
const path = require('path');

const root = path.resolve(__dirname, '..');
const appRoot = path.join(root, 'app');

function walk(directory, predicate = () => true) {
  if (!fs.existsSync(directory)) return [];
  const entries = fs.readdirSync(directory, {withFileTypes: true});
  return entries.flatMap(entry => {
    const fullPath = path.join(directory, entry.name);
    if (entry.isDirectory()) return walk(fullPath, predicate);
    return predicate(fullPath) ? [fullPath] : [];
  });
}

function relative(filePath) {
  return path.relative(root, filePath).replace(/\\/g, '/');
}

function sourceFiles(directory) {
  return walk(directory, file =>
    /\.(js|jsx|ts|tsx)$/.test(file) &&
    !/(^|[\\/])(node_modules|build|Pods)[\\/]/.test(file),
  );
}

function countFiles(directory, predicate) {
  return walk(directory, predicate).length;
}

const appSource = sourceFiles(appRoot);
const screens = sourceFiles(path.join(appRoot, 'screens'));
const components = sourceFiles(path.join(appRoot, 'components'));
const services = sourceFiles(path.join(appRoot, 'services'));
const redux = sourceFiles(path.join(appRoot, 'redux'));
const contexts = sourceFiles(path.join(appRoot, 'contexts'));
const hooks = sourceFiles(path.join(appRoot, 'hooks'));
const navigation = sourceFiles(path.join(appRoot, 'navigation'));
const assets = walk(path.join(appRoot, 'assets'), file =>
  /\.(png|jpe?g|gif|webp|svg|heic)$/i.test(file),
);

const routeFiles = navigation
  .map(file => ({
    file: relative(file),
    registrations: (fs.readFileSync(file, 'utf8').match(/<(?:Stack|Tab|Drawer)\.Screen\b/g) || []).length,
  }))
  .filter(item => item.registrations > 0)
  .sort((a, b) => a.file.localeCompare(b.file));

const screenNames = new Set(
  screens.map(file => path.basename(file).replace(/\.(js|jsx|ts|tsx)$/i, '')),
);

const navigationImports = navigation.flatMap(file =>
  (fs.readFileSync(file, 'utf8').match(/(?:from\s+|require\()['"]([^'"]+)['"]/g) || [])
    .map(match => match.replace(/^(?:from\s+|require\()['"]/, '').replace(/['"]$/, ''))
    .filter(specifier => specifier.includes('../screens/'))
    .map(specifier => specifier.replace(/^\.\.\/screens\//, '').replace(/\.(js|jsx|ts|tsx)$/i, '')),
);

const registeredScreens = [...new Set(navigationImports)].sort();
const unregisteredScreens = [...screenNames]
  .filter(name => !registeredScreens.includes(name))
  .sort();

const assetExtensions = {};
assets.forEach(file => {
  const extension = path.extname(file).toLowerCase() || '[none]';
  assetExtensions[extension] = (assetExtensions[extension] || 0) + 1;
});

const packageJson = JSON.parse(fs.readFileSync(path.join(root, 'package.json'), 'utf8'));
const testFiles = [
  ...walk(root, file => !/(node_modules|android[\\/](?:build|\\.gradle)|ios[\\/](?:Pods|build))/.test(file) && /\.(test|spec)\.(js|jsx|ts|tsx)$/.test(file)),
];

const report = {
  generatedAt: new Date().toISOString(),
  package: {
    name: packageJson.name,
    version: packageJson.version,
  },
  inventory: {
    appSourceFiles: appSource.length,
    jsSourceFiles: appSource.filter(file => /\.jsx?$/.test(file)).length,
    tsSourceFiles: appSource.filter(file => /\.tsx?$/.test(file)).length,
    screens: screens.length,
    components: components.length,
    navigationFiles: navigation.length,
    services: services.length,
    reduxFiles: redux.length,
    contexts: contexts.length,
    hooks: hooks.length,
    appAssets: assets.length,
  },
  assetExtensions,
  navigationRouteRegistrations: routeFiles,
  navigationRegistrationTotal: routeFiles.reduce((total, item) => total + item.registrations, 0),
  registeredScreensFromNavigationImports: registeredScreens,
  screensNotFoundInDirectNavigationImports: unregisteredScreens,
  tests: testFiles.map(relative).sort(),
};

const output = path.join(root, 'docs', 'generated-project-inventory.json');
fs.writeFileSync(output, `${JSON.stringify(report, null, 2)}\n`);
console.log(`Wrote ${relative(output)}`);
console.log(JSON.stringify(report.inventory, null, 2));
