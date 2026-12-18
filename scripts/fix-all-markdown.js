#!/usr/bin/env node
const fs = require('fs');
const path = require('path');
const glob = require('glob');

// Find all markdown files
const files = glob.sync('**/*.md', {
  ignore: ['node_modules/**', 'shareuptime-backend/**', 'android/**', 'ios/**'],
});

console.log(`Found ${files.length} markdown files to process\n`);

let totalFixed = 0;

files.forEach(file => {
  const filePath = path.join(process.cwd(), file);
  if (!fs.existsSync(filePath)) return;

  let content = fs.readFileSync(filePath, 'utf8');
  const originalContent = content;

  // Fix 1: Add language to code blocks
  content = content.replace(/```\n/g, '```text\n');

  // Fix 2: Add blank lines around code blocks
  content = content.replace(/([^\n])\n```/g, '$1\n\n```');
  content = content.replace(/```\n([^\n])/g, '```\n\n$1');

  // Fix 3: Add blank lines around tables
  content = content.replace(/([^\n])\n\|/g, '$1\n\n|');
  content = content.replace(/\|\n([^\n|])/g, '|\n\n$1');

  // Fix 4: Wrap bare URLs with <>
  content = content.replace(
    /(?<![<\(\[])(https?:\/\/[^\s\)<>\]]+)(?![>\)\]])/g,
    '<$1>',
  );

  // Fix 5: Fix email addresses
  content = content.replace(
    /(?<![<\(])([\w\.-]+@[\w\.-]+\.\w+)(?![>\)])/g,
    '<$1>',
  );

  // Fix 6: Convert **text** on its own line to proper heading
  content = content.replace(/^\*\*([^*\n]+)\*\*$/gm, '#### $1');

  // Fix 7: Fix ordered list numbering
  const lines = content.split('\n');
  let inOrderedList = false;
  let expectedNum = 1;

  for (let i = 0; i < lines.length; i++) {
    const match = lines[i].match(/^(\d+)\.\s/);
    if (match) {
      if (!inOrderedList) {
        inOrderedList = true;
        expectedNum = 1;
      }
      if (parseInt(match[1]) !== expectedNum) {
        lines[i] = lines[i].replace(/^\d+\./, `${expectedNum}.`);
      }
      expectedNum++;
    } else if (lines[i].trim() === '') {
      inOrderedList = false;
      expectedNum = 1;
    } else if (!lines[i].match(/^  /)) {
      inOrderedList = false;
      expectedNum = 1;
    }
  }
  content = lines.join('\n');

  if (content !== originalContent) {
    fs.writeFileSync(filePath, content, 'utf8');
    totalFixed++;
    console.log(`✅ ${file}`);
  }
});

console.log(`\n🎉 Fixed ${totalFixed}/${files.length} files`);
