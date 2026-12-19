const fs = require('fs');
const path = require('path');

const root = path.resolve(__dirname, '..');
const appRoot = path.join(root, 'app');
const serviceRoot = path.join(appRoot, 'services');

function walk(directory) {
  return fs.readdirSync(directory, {withFileTypes: true}).flatMap(entry => {
    const fullPath = path.join(directory, entry.name);
    if (entry.isDirectory()) return walk(fullPath);
    return [fullPath];
  });
}

function relative(filePath) {
  return path.relative(root, filePath).replace(/\\/g, '/');
}

const sourceFiles = walk(appRoot).filter(file =>
  /\.(js|jsx|ts|tsx)$/.test(file),
);
const serviceFiles = fs
  .readdirSync(serviceRoot)
  .filter(file => /\.(js|jsx|ts|tsx)$/.test(file))
  .sort();

const inventory = serviceFiles.map(fileName => {
  const stem = fileName.replace(/\.(js|jsx|ts|tsx)$/i, '');
  const directImports = sourceFiles
    .filter(file => file !== path.join(serviceRoot, fileName))
    .filter(file => {
      const content = fs.readFileSync(file, 'utf8');
      return (
        content.includes(`services/${stem}`) ||
        content.includes(`services/${fileName}`) ||
        content.includes(`./${stem}`) ||
        content.includes(`./${fileName}`)
      );
    })
    .map(relative)
    .sort();

  return {
    file: `app/services/${fileName}`,
    stem,
    referencingFiles: directImports,
    referenceCount: directImports.length,
  };
});

const groups = {};
inventory.forEach(item => {
  const normalized = item.stem
    .toLowerCase()
    .replace(/[-_.]/g, '');
  groups[normalized] = groups[normalized] || [];
  groups[normalized].push(item.file);
});

const report = {
  generatedAt: new Date().toISOString(),
  services: inventory,
  likelyDuplicates: Object.fromEntries(
    Object.entries(groups).filter(([, files]) => files.length > 1),
  ),
};

const output = path.join(root, 'docs', 'generated-service-inventory.json');
fs.writeFileSync(output, `${JSON.stringify(report, null, 2)}\n`);
console.log(`Wrote ${relative(output)}`);
