#!/usr/bin/env node
const fs = require('fs');
const path = require('path');

// Fix CLEANUP_REPORT.md heading levels
const cleanupPath = 'CLEANUP_REPORT.md';
if (fs.existsSync(cleanupPath)) {
  let content = fs.readFileSync(cleanupPath, 'utf8');
  // Change h4 to h3 where needed to maintain proper hierarchy
  content = content.replace(/^#### (.+)$/gm, (match, text) => {
    // Keep h4 only under h3, otherwise convert to h3
    const lines = content.split('\n');
    const currentIndex = lines.indexOf(match);
    let hasH3Above = false;
    for (let i = currentIndex - 1; i >= 0; i--) {
      if (lines[i].startsWith('### ')) {
        hasH3Above = true;
        break;
      }
      if (lines[i].startsWith('## ')) break;
    }
    return hasH3Above ? match : '### ' + text;
  });
  fs.writeFileSync(cleanupPath, content);
  console.log('✅ Fixed CLEANUP_REPORT.md heading levels');
}

// Fix docs/API_INTEGRATION_STATUS.md
const apiStatusPath = 'docs/API_INTEGRATION_STATUS.md';
if (fs.existsSync(apiStatusPath)) {
  let content = fs.readFileSync(apiStatusPath, 'utf8');

  // Fix bare URLs
  content = content.replace(
    /(?<![\(\[<])(https?:\/\/[^\s\)>\]]+)(?![\)\]>])/g,
    '<$1>',
  );

  // Fix code blocks without language
  content = content.replace(/```\n(?!```)/g, '```javascript\n');

  // Fix table issues - add proper table format
  content = content.replace(/\| (.+) \|$/gm, (match, text) => {
    // If it's a single column pretending to be multiple, fix it
    if (!text.includes('|') && match.split('|').length < 4) {
      return '| ' + text + ' | - | - | - |';
    }
    return match;
  });

  fs.writeFileSync(apiStatusPath, content);
  console.log('✅ Fixed docs/API_INTEGRATION_STATUS.md');
}

console.log('🎉 Phase 2 markdown fixes completed!');
