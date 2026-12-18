#!/usr/bin/env node
/**
 * Fix all markdown lint issues automatically
 */
const fs = require('fs');
const path = require('path');

const files = [
  'BACKEND_README.md',
  'DEPLOY.md',
  'README.md',
  'CLEANUP_REPORT.md',
  'FINAL_ANALYSIS_REPORT.md',
  'FINAL_PRODUCTION_AUDIT_REPORT_TR.md',
  'CONTRIBUTING.md',
];

let totalFixed = 0;

files.forEach(file => {
  const filePath = path.join(process.cwd(), file);
  if (!fs.existsSync(filePath)) {
    console.log(`⚠️  ${file} not found, skipping`);
    return;
  }

  let content = fs.readFileSync(filePath, 'utf8');
  const originalContent = content;
  let fixCount = 0;

  // Fix 1: Add language to code blocks without language
  content = content.replace(/```\n(?!```)/g, (match, offset) => {
    // Check context to determine language
    const before = content.substring(Math.max(0, offset - 100), offset);
    if (
      before.includes('bash') ||
      before.includes('command') ||
      before.includes('terminal')
    ) {
      fixCount++;
      return '```bash\n';
    } else if (before.includes('json') || before.includes('package')) {
      fixCount++;
      return '```json\n';
    } else if (before.includes('javascript') || before.includes('.js')) {
      fixCount++;
      return '```javascript\n';
    } else if (
      before.includes('endpoint') ||
      before.includes('API') ||
      before.includes('POST') ||
      before.includes('GET')
    ) {
      fixCount++;
      return '```http\n';
    }
    fixCount++;
    return '```text\n';
  });

  // Fix 2: Add blank lines around code blocks
  content = content.replace(/([^\n])\n```/g, '$1\n\n```');
  content = content.replace(/```\n([^\n])/g, '```\n\n$1');

  // Fix 3: Add blank lines around tables
  content = content.replace(/([^\n])\n\|/g, '$1\n\n|');
  content = content.replace(/\|\n([^\n|])/g, '|\n\n$1');

  // Fix 4: Replace bare URLs with proper markdown links
  content = content.replace(
    /(?<![\(\[])(https?:\/\/[^\s\)]+)(?![\)\]])/g,
    '<$1>',
  );

  // Fix 5: Change emphasis headings to proper headings
  content = content.replace(/^\*\*([^*]+)\*\*$/gm, '#### $1');

  if (content !== originalContent) {
    fs.writeFileSync(filePath, content, 'utf8');
    totalFixed++;
    console.log(`✅ ${file} - Fixed ${fixCount}+ issues`);
  } else {
    console.log(`✓  ${file} - No changes needed`);
  }
});

console.log(`\n🎉 Total files fixed: ${totalFixed}/${files.length}`);
