#!/usr/bin/env node

/**
 * ShareUp AI Code Reviewer - OpenAI-Powered Code Analysis
 * 
 * Uses GPT-4 to analyze code for:
 * - React Native 0.82.1 best practices
 * - Redux Toolkit 2.11.1 patterns
 * - React Navigation 7.x standards
 * - Security vulnerabilities
 * - Performance issues
 * - Code quality and maintainability
 * 
 * Usage:
 *   node scripts/ai-agent/code-reviewer.js <file-path>
 *   npm run ai:review app/screens/HomeScreen.js
 * 
 * Configuration:
 *   Set OPENAI_API_KEY environment variable (optional)
 *   If not set, provides static analysis only
 */

const fs = require('fs');
const path = require('path');

// Color codes
const colors = {
  reset: '\x1b[0m',
  bright: '\x1b[1m',
  green: '\x1b[32m',
  red: '\x1b[31m',
  yellow: '\x1b[33m',
  blue: '\x1b[34m',
  magenta: '\x1b[35m',
  cyan: '\x1b[36m',
};

function log(message, color = 'reset') {
  console.log(`${colors[color]}${message}${colors.reset}`);
}

function section(title) {
  console.log('\n' + '='.repeat(80));
  log(` ${title}`, 'cyan');
  console.log('='.repeat(80));
}

function success(message) {
  log(`✅ ${message}`, 'green');
}

function error(message) {
  log(`❌ ${message}`, 'red');
}

function warn(message) {
  log(`⚠️  ${message}`, 'yellow');
}

function info(message) {
  log(`ℹ️  ${message}`, 'blue');
}

// Check if OpenAI is available
function isOpenAIAvailable() {
  return !!process.env.OPENAI_API_KEY;
}

// Static code analysis (works without OpenAI)
function performStaticAnalysis(code, filePath) {
  const issues = [];
  const recommendations = [];
  
  const ext = path.extname(filePath);
  const isJS = ['.js', '.jsx', '.ts', '.tsx'].includes(ext);
  
  if (!isJS) {
    return {
      issues: ['File is not a JavaScript/TypeScript file'],
      recommendations: [],
    };
  }
  
  // Check for common React Native anti-patterns
  
  // 1. Missing key prop in lists
  if (code.includes('.map(') && !code.includes('key=')) {
    issues.push('Potential missing key prop in list rendering');
    recommendations.push('Always provide unique key prop when rendering lists');
  }
  
  // 2. Direct state mutation in Redux
  if (code.includes('state.') && code.includes('=') && code.includes('redux')) {
    const lines = code.split('\n');
    lines.forEach((line, index) => {
      if (line.includes('state.') && line.includes('=') && !line.includes('state.loading')) {
        issues.push(`Line ${index + 1}: Possible direct state mutation`);
        recommendations.push('Use Redux Toolkit createSlice with immer for safe mutations');
      }
    });
  }
  
  // 3. Console.log in production
  const consoleMatches = code.match(/console\.(log|debug|warn)/g);
  if (consoleMatches && consoleMatches.length > 3) {
    warn(`Found ${consoleMatches.length} console statements`);
    recommendations.push('Consider using a proper logging library or remove debug logs');
  }
  
  // 4. Inline styles
  if (code.includes('style={{') && code.split('style={{').length > 5) {
    issues.push('Excessive inline styles detected');
    recommendations.push('Use StyleSheet.create() for better performance');
  }
  
  // 5. Missing error handling
  if (code.includes('async') || code.includes('.then(')) {
    if (!code.includes('catch') && !code.includes('try')) {
      issues.push('Async code without error handling');
      recommendations.push('Always handle errors in async operations');
    }
  }
  
  // 6. useEffect missing dependencies
  if (code.includes('useEffect')) {
    const useEffectBlocks = code.match(/useEffect\([^)]+\)/g);
    if (useEffectBlocks) {
      useEffectBlocks.forEach(block => {
        if (block.includes('[]') && block.length > 100) {
          issues.push('Large useEffect with empty dependency array');
          recommendations.push('Review useEffect dependencies for potential missing values');
        }
      });
    }
  }
  
  // 7. Redux Toolkit best practices
  if (code.includes('createSlice')) {
    if (!code.includes('reducers:')) {
      issues.push('createSlice without reducers');
    }
    if (code.includes('extraReducers') && !code.includes('builder')) {
      recommendations.push('Use builder callback notation for extraReducers (RTK 2.x)');
    }
  }
  
  // 8. React Navigation patterns
  if (code.includes('navigation.navigate') || code.includes('Stack.Navigator')) {
    if (!code.includes('useNavigation') && code.includes('navigation.navigate')) {
      recommendations.push('Consider using useNavigation hook for better type safety');
    }
  }
  
  // 9. Security checks
  if (code.includes('eval(') || code.includes('dangerouslySetInnerHTML')) {
    issues.push('Potentially dangerous code pattern detected');
    recommendations.push('Avoid eval() and dangerouslySetInnerHTML for security');
  }
  
  // 10. Performance patterns
  if (code.includes('FlatList') && !code.includes('keyExtractor')) {
    issues.push('FlatList without keyExtractor');
    recommendations.push('Always provide keyExtractor for optimal list performance');
  }
  
  return { issues, recommendations };
}

// Analyze with OpenAI (if API key is available)
async function analyzeWithOpenAI(code, filePath) {
  try {
    // Dynamically import OpenAI only if API key exists
    const { default: OpenAI } = await import('openai');
    
    const openai = new OpenAI({
      apiKey: process.env.OPENAI_API_KEY,
    });
    
    const prompt = `You are an expert React Native developer reviewing code for a production mobile app.

Project Context:
- React Native: 0.82.1
- Redux Toolkit: 2.11.1
- React Navigation: 7.x
- Axios: 1.13.2

Please review the following file and provide:
1. Code quality assessment
2. Best practices violations
3. Security concerns
4. Performance issues
5. Specific recommendations

File: ${filePath}

Code:
\`\`\`javascript
${code}
\`\`\`

Provide a concise, actionable review focusing on the most important issues.`;

    info('Analyzing with GPT-4...');
    
    const response = await openai.chat.completions.create({
      model: 'gpt-4',
      messages: [
        {
          role: 'system',
          content: 'You are an expert React Native code reviewer. Provide concise, actionable feedback.',
        },
        {
          role: 'user',
          content: prompt,
        },
      ],
      max_tokens: 1000,
      temperature: 0.3,
    });
    
    return response.choices[0].message.content;
  } catch (err) {
    if (err.code === 'MODULE_NOT_FOUND') {
      warn('OpenAI package not installed. Run: npm install openai');
      return null;
    }
    throw err;
  }
}

// Main review function
async function reviewFile(filePath) {
  section(`🔍 Code Review: ${filePath}`);
  
  // Check if file exists
  if (!fs.existsSync(filePath)) {
    error(`File not found: ${filePath}`);
    process.exit(1);
  }
  
  // Read file content
  const code = fs.readFileSync(filePath, 'utf8');
  const lines = code.split('\n').length;
  const chars = code.length;
  
  info(`File size: ${lines} lines, ${chars} characters`);
  
  // Perform static analysis
  console.log('\n' + '-'.repeat(60));
  log(' Static Analysis', 'blue');
  console.log('-'.repeat(60));
  
  const staticResults = performStaticAnalysis(code, filePath);
  
  if (staticResults.issues.length > 0) {
    console.log('\n📋 Issues Found:');
    staticResults.issues.forEach((issue, index) => {
      warn(`  ${index + 1}. ${issue}`);
    });
  } else {
    success('No obvious issues detected');
  }
  
  if (staticResults.recommendations.length > 0) {
    console.log('\n💡 Recommendations:');
    staticResults.recommendations.forEach((rec, index) => {
      info(`  ${index + 1}. ${rec}`);
    });
  }
  
  // Try OpenAI analysis if available
  if (isOpenAIAvailable()) {
    console.log('\n' + '-'.repeat(60));
    log(' AI-Powered Analysis (GPT-4)', 'magenta');
    console.log('-'.repeat(60) + '\n');
    
    try {
      const aiReview = await analyzeWithOpenAI(code, filePath);
      
      if (aiReview) {
        console.log(aiReview);
      }
    } catch (err) {
      error(`AI analysis failed: ${err.message}`);
      warn('Continuing with static analysis only');
    }
  } else {
    console.log('\n' + '-'.repeat(60));
    log(' AI Analysis Not Available', 'yellow');
    console.log('-'.repeat(60));
    info('Set OPENAI_API_KEY environment variable to enable GPT-4 analysis');
    info('Example: export OPENAI_API_KEY=sk-...');
  }
  
  // Summary
  section('📊 Review Summary');
  
  console.log(`\nFile: ${filePath}`);
  console.log(`Issues: ${staticResults.issues.length}`);
  console.log(`Recommendations: ${staticResults.recommendations.length}`);
  
  if (staticResults.issues.length > 0) {
    warn('\n⚠️  This file needs attention');
  } else {
    success('\n✨ Code looks good!');
  }
}

// Main execution
async function main() {
  const args = process.argv.slice(2);
  
  if (args.length === 0) {
    error('Usage: node code-reviewer.js <file-path>');
    error('Example: node code-reviewer.js app/screens/HomeScreen.js');
    process.exit(1);
  }
  
  const filePath = args[0];
  await reviewFile(filePath);
}

// Run if executed directly
if (require.main === module) {
  main().catch(err => {
    error(`Fatal error: ${err.message}`);
    process.exit(1);
  });
}

module.exports = { reviewFile, performStaticAnalysis };
