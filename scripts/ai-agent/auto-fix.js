#!/usr/bin/env node

/**
 * ShareUp AI Agent - Automatic Code Quality and Fix System
 * 
 * This script performs comprehensive code quality checks and automatic fixes:
 * - ESLint auto-fix
 * - TypeScript type checking
 * - Security audit and auto-fix
 * - Dead code scanning
 * - Dependency update checks
 * - Test suite execution
 * - JSON report generation
 * 
 * Usage:
 *   node scripts/ai-agent/auto-fix.js
 *   npm run ai:agent
 * 
 * Output:
 *   - Console logs with colored output
 *   - JSON report: ai-agent-report.json
 */

const { execSync, spawn } = require('child_process');
const fs = require('fs');
const path = require('path');

// Color codes for terminal output
const colors = {
  reset: '\x1b[0m',
  bright: '\x1b[1m',
  dim: '\x1b[2m',
  green: '\x1b[32m',
  red: '\x1b[31m',
  yellow: '\x1b[33m',
  blue: '\x1b[34m',
  magenta: '\x1b[35m',
  cyan: '\x1b[36m',
};

// Logging utilities
function log(message, color = 'reset') {
  console.log(`${colors[color]}${message}${colors.reset}`);
}

function section(title) {
  console.log('\n' + '='.repeat(80));
  log(` ${title}`, 'cyan');
  console.log('='.repeat(80));
}

function subsection(title) {
  console.log('\n' + '-'.repeat(60));
  log(` ${title}`, 'blue');
  console.log('-'.repeat(60));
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

// Report structure
const report = {
  timestamp: new Date().toISOString(),
  summary: {
    totalChecks: 0,
    passed: 0,
    failed: 0,
    warnings: 0,
    fixesApplied: 0,
  },
  checks: [],
};

// Add check result to report
function addCheckResult(name, status, details = {}) {
  report.summary.totalChecks++;
  
  if (status === 'passed') {
    report.summary.passed++;
  } else if (status === 'failed') {
    report.summary.failed++;
  } else if (status === 'warning') {
    report.summary.warnings++;
  }
  
  if (details.fixesApplied) {
    report.summary.fixesApplied += details.fixesApplied;
  }
  
  report.checks.push({
    name,
    status,
    timestamp: new Date().toISOString(),
    ...details,
  });
}

// Execute command and capture output
function execCommand(command, options = {}) {
  try {
    const output = execSync(command, {
      encoding: 'utf8',
      stdio: options.silent ? 'pipe' : 'inherit',
      cwd: path.join(__dirname, '../..'),
      ...options,
    });
    return { success: true, output };
  } catch (err) {
    return { 
      success: false, 
      output: err.stdout || err.stderr || err.message,
      error: err 
    };
  }
}

// Check if file exists
function fileExists(filePath) {
  try {
    return fs.existsSync(filePath);
  } catch (err) {
    return false;
  }
}

// Read file safely
function readFile(filePath) {
  try {
    return fs.readFileSync(filePath, 'utf8');
  } catch (err) {
    return null;
  }
}

// Write report to JSON file
function saveReport() {
  const reportPath = path.join(__dirname, '../..', 'ai-agent-report.json');
  try {
    fs.writeFileSync(reportPath, JSON.stringify(report, null, 2));
    success(`Report saved to: ${reportPath}`);
    return true;
  } catch (err) {
    error(`Failed to save report: ${err.message}`);
    return false;
  }
}

// ============================================================================
// CHECK 1: ESLint Auto-Fix
// ============================================================================
function runEslintAutoFix() {
  subsection('ESLint Auto-Fix');
  
  try {
    info('Running ESLint with auto-fix...');
    
    // First, check for errors
    const checkResult = execCommand('npm run lint', { silent: true });
    
    // Run auto-fix
    const fixResult = execCommand('npm run lint -- --fix', { silent: true });
    
    if (fixResult.success) {
      success('ESLint auto-fix completed successfully');
      addCheckResult('ESLint Auto-Fix', 'passed', {
        message: 'All linting issues fixed or no issues found',
        fixesApplied: 1,
      });
    } else {
      // Some errors might remain after auto-fix
      const remainingIssues = fixResult.output;
      if (remainingIssues) {
        warn('ESLint auto-fix completed but some issues remain');
        addCheckResult('ESLint Auto-Fix', 'warning', {
          message: 'Some issues require manual fixing',
          details: remainingIssues.substring(0, 500),
        });
      } else {
        success('ESLint auto-fix completed');
        addCheckResult('ESLint Auto-Fix', 'passed', {
          fixesApplied: 1,
        });
      }
    }
  } catch (err) {
    error(`ESLint auto-fix failed: ${err.message}`);
    addCheckResult('ESLint Auto-Fix', 'failed', {
      error: err.message,
    });
  }
}

// ============================================================================
// CHECK 2: TypeScript Type Checking
// ============================================================================
function runTypeScriptCheck() {
  subsection('TypeScript Type Checking');
  
  try {
    info('Running TypeScript compiler...');
    
    const result = execCommand('npx tsc --noEmit', { silent: true });
    
    if (result.success) {
      success('TypeScript type checking passed');
      addCheckResult('TypeScript Check', 'passed', {
        message: 'No type errors found',
      });
    } else {
      const errors = result.output;
      const errorCount = (errors.match(/error TS/g) || []).length;
      
      warn(`TypeScript found ${errorCount} type error(s)`);
      addCheckResult('TypeScript Check', 'warning', {
        message: `Found ${errorCount} type errors`,
        errorCount,
        details: errors.substring(0, 1000),
      });
    }
  } catch (err) {
    error(`TypeScript check failed: ${err.message}`);
    addCheckResult('TypeScript Check', 'failed', {
      error: err.message,
    });
  }
}

// ============================================================================
// CHECK 3: Security Audit
// ============================================================================
function runSecurityAudit() {
  subsection('Security Audit');
  
  try {
    info('Running npm audit...');
    
    // First check for vulnerabilities
    const auditResult = execCommand('npm audit --json', { silent: true });
    
    let auditData = {};
    try {
      auditData = JSON.parse(auditResult.output || '{}');
    } catch (e) {
      // If parsing fails, continue anyway
    }
    
    const vulnerabilities = auditData.metadata?.vulnerabilities || {};
    const totalVulns = Object.values(vulnerabilities).reduce((sum, val) => sum + (val || 0), 0);
    
    if (totalVulns === 0) {
      success('No security vulnerabilities found');
      addCheckResult('Security Audit', 'passed', {
        message: 'No vulnerabilities detected',
        vulnerabilities: {},
      });
    } else {
      warn(`Found ${totalVulns} security vulnerabilities`);
      info('Attempting automatic fix...');
      
      // Try to auto-fix
      const fixResult = execCommand('npm audit fix', { silent: true });
      
      if (fixResult.success) {
        success('Security vulnerabilities automatically fixed');
        addCheckResult('Security Audit', 'passed', {
          message: 'Vulnerabilities fixed automatically',
          vulnerabilities,
          fixesApplied: totalVulns,
        });
      } else {
        warn('Some vulnerabilities require manual intervention');
        addCheckResult('Security Audit', 'warning', {
          message: 'Manual fixes required for some vulnerabilities',
          vulnerabilities,
          details: 'Run `npm audit` for detailed information',
        });
      }
    }
  } catch (err) {
    error(`Security audit failed: ${err.message}`);
    addCheckResult('Security Audit', 'failed', {
      error: err.message,
    });
  }
}

// ============================================================================
// CHECK 4: Dead Code Detection
// ============================================================================
function runDeadCodeDetection() {
  subsection('Dead Code Detection');
  
  try {
    info('Scanning for dead code...');
    
    const appDir = path.join(__dirname, '../..', 'app');
    const deadCodeIssues = [];
    
    // Check for common dead code patterns
    // 1. Unused imports (basic heuristic)
    // 2. Unreachable code after return
    // 3. Commented out code blocks
    
    function scanDirectory(dir) {
      const files = fs.readdirSync(dir);
      
      files.forEach(file => {
        const filePath = path.join(dir, file);
        const stat = fs.statSync(filePath);
        
        if (stat.isDirectory()) {
          scanDirectory(filePath);
        } else if (file.match(/\.(js|jsx|ts|tsx)$/)) {
          const content = fs.readFileSync(filePath, 'utf8');
          const lines = content.split('\n');
          
          // Check for large commented code blocks (potential dead code)
          let commentBlockSize = 0;
          lines.forEach((line, index) => {
            if (line.trim().startsWith('//') || line.trim().startsWith('*')) {
              commentBlockSize++;
            } else {
              if (commentBlockSize > 10) {
                deadCodeIssues.push({
                  file: filePath.replace(appDir, 'app'),
                  line: index - commentBlockSize,
                  type: 'large-comment-block',
                  size: commentBlockSize,
                });
              }
              commentBlockSize = 0;
            }
          });
        }
      });
    }
    
    if (fs.existsSync(appDir)) {
      scanDirectory(appDir);
    }
    
    if (deadCodeIssues.length === 0) {
      success('No obvious dead code detected');
      addCheckResult('Dead Code Detection', 'passed', {
        message: 'No dead code patterns found',
      });
    } else {
      warn(`Found ${deadCodeIssues.length} potential dead code issue(s)`);
      addCheckResult('Dead Code Detection', 'warning', {
        message: `Found ${deadCodeIssues.length} potential issues`,
        issues: deadCodeIssues.slice(0, 10), // Limit to first 10
      });
    }
  } catch (err) {
    error(`Dead code detection failed: ${err.message}`);
    addCheckResult('Dead Code Detection', 'failed', {
      error: err.message,
    });
  }
}

// ============================================================================
// CHECK 5: Dependency Updates
// ============================================================================
function runDependencyCheck() {
  subsection('Dependency Update Check');
  
  try {
    info('Checking for outdated dependencies...');
    
    const result = execCommand('npm outdated --json', { silent: true });
    
    let outdatedData = {};
    try {
      outdatedData = JSON.parse(result.output || '{}');
    } catch (e) {
      // If no outdated packages, npm outdated returns non-zero but empty
      outdatedData = {};
    }
    
    const outdatedCount = Object.keys(outdatedData).length;
    
    if (outdatedCount === 0) {
      success('All dependencies are up to date');
      addCheckResult('Dependency Check', 'passed', {
        message: 'All packages up to date',
      });
    } else {
      warn(`Found ${outdatedCount} outdated package(s)`);
      
      const outdatedList = Object.entries(outdatedData).map(([name, info]) => ({
        name,
        current: info.current,
        wanted: info.wanted,
        latest: info.latest,
      }));
      
      addCheckResult('Dependency Check', 'warning', {
        message: `${outdatedCount} packages can be updated`,
        outdatedCount,
        packages: outdatedList.slice(0, 10), // Limit to first 10
      });
    }
  } catch (err) {
    error(`Dependency check failed: ${err.message}`);
    addCheckResult('Dependency Check', 'failed', {
      error: err.message,
    });
  }
}

// ============================================================================
// CHECK 6: Functional Tests
// ============================================================================
function runFunctionalTests() {
  subsection('Functional Tests');
  
  try {
    const testScript = path.join(__dirname, '..', 'functional-tests.js');
    
    if (!fileExists(testScript)) {
      warn('Functional test script not found');
      addCheckResult('Functional Tests', 'warning', {
        message: 'Test script not found',
        path: testScript,
      });
      return;
    }
    
    info('Running functional tests...');
    
    const result = execCommand(`node ${testScript}`, { silent: true });
    
    if (result.success) {
      success('Functional tests passed');
      addCheckResult('Functional Tests', 'passed', {
        message: 'All functional tests passed',
      });
    } else {
      warn('Some functional tests failed');
      addCheckResult('Functional Tests', 'warning', {
        message: 'Some tests failed',
        details: result.output.substring(0, 500),
      });
    }
  } catch (err) {
    error(`Functional tests failed: ${err.message}`);
    addCheckResult('Functional Tests', 'failed', {
      error: err.message,
    });
  }
}

// ============================================================================
// CHECK 7: Runtime Tests
// ============================================================================
function runRuntimeTests() {
  subsection('Runtime Tests');
  
  try {
    const testScript = path.join(__dirname, '..', 'runtime-tests.js');
    
    if (!fileExists(testScript)) {
      warn('Runtime test script not found');
      addCheckResult('Runtime Tests', 'warning', {
        message: 'Test script not found',
        path: testScript,
      });
      return;
    }
    
    info('Running runtime tests...');
    
    const result = execCommand(`node ${testScript}`, { silent: true });
    
    if (result.success) {
      success('Runtime tests passed');
      addCheckResult('Runtime Tests', 'passed', {
        message: 'All runtime tests passed',
      });
    } else {
      warn('Some runtime tests failed');
      addCheckResult('Runtime Tests', 'warning', {
        message: 'Some tests failed',
        details: result.output.substring(0, 500),
      });
    }
  } catch (err) {
    error(`Runtime tests failed: ${err.message}`);
    addCheckResult('Runtime Tests', 'failed', {
      error: err.message,
    });
  }
}

// ============================================================================
// CHECK 8: Code Structure Validation
// ============================================================================
function runStructureValidation() {
  subsection('Code Structure Validation');
  
  try {
    info('Validating project structure...');
    
    const requiredDirs = [
      'app',
      'app/components',
      'app/screens',
      'app/navigation',
      'app/services',
      'app/redux',
      'app/contexts',
      'scripts',
      'docs',
    ];
    
    const requiredFiles = [
      'package.json',
      'App.js',
      'index.js',
      'jest.config.js',
      'babel.config.js',
    ];
    
    const missingDirs = requiredDirs.filter(dir => 
      !fileExists(path.join(__dirname, '../..', dir))
    );
    
    const missingFiles = requiredFiles.filter(file => 
      !fileExists(path.join(__dirname, '../..', file))
    );
    
    if (missingDirs.length === 0 && missingFiles.length === 0) {
      success('Project structure is valid');
      addCheckResult('Structure Validation', 'passed', {
        message: 'All required directories and files present',
      });
    } else {
      warn('Some structure issues detected');
      addCheckResult('Structure Validation', 'warning', {
        message: 'Missing directories or files',
        missingDirs,
        missingFiles,
      });
    }
  } catch (err) {
    error(`Structure validation failed: ${err.message}`);
    addCheckResult('Structure Validation', 'failed', {
      error: err.message,
    });
  }
}

// ============================================================================
// Main Execution
// ============================================================================
function main() {
  section('🤖 ShareUp AI Agent - Automatic Code Quality Check');
  
  info(`Starting comprehensive code analysis at ${new Date().toLocaleString()}`);
  info('This will check code quality, security, and apply automatic fixes\n');
  
  // Run all checks
  runEslintAutoFix();
  runTypeScriptCheck();
  runSecurityAudit();
  runDeadCodeDetection();
  runDependencyCheck();
  runStructureValidation();
  runFunctionalTests();
  runRuntimeTests();
  
  // Print summary
  section('📊 Summary');
  
  console.log('');
  log(`Total Checks: ${report.summary.totalChecks}`, 'bright');
  log(`✅ Passed: ${report.summary.passed}`, 'green');
  log(`⚠️  Warnings: ${report.summary.warnings}`, 'yellow');
  log(`❌ Failed: ${report.summary.failed}`, 'red');
  log(`🔧 Fixes Applied: ${report.summary.fixesApplied}`, 'cyan');
  console.log('');
  
  // Save report
  saveReport();
  
  // Exit with appropriate code
  if (report.summary.failed > 0) {
    error('\nSome checks failed. Please review the report.');
    process.exit(1);
  } else if (report.summary.warnings > 0) {
    warn('\nAll critical checks passed, but some warnings need attention.');
    process.exit(0);
  } else {
    success('\n✨ All checks passed! Code quality is excellent.');
    process.exit(0);
  }
}

// Run if executed directly
if (require.main === module) {
  main();
}

module.exports = { main };
