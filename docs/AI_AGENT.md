# AI Agent System Documentation

## Overview

The ShareUp AI Agent is an automated code quality and security system that helps maintain high code standards throughout the development lifecycle. It integrates seamlessly with your development workflow through pre-commit hooks, manual commands, and CI/CD pipelines.

## Table of Contents

- [Features](#features)
- [Quick Start](#quick-start)
- [Components](#components)
- [Usage](#usage)
- [Configuration](#configuration)
- [CI/CD Integration](#cicd-integration)
- [Best Practices](#best-practices)
- [Troubleshooting](#troubleshooting)

## Features

### Automated Checks

1. **ESLint Auto-Fix** - Automatically fixes code style and quality issues
2. **TypeScript Type Checking** - Validates type safety across the codebase
3. **Security Audit** - Scans for vulnerabilities and applies automatic fixes
4. **Dead Code Detection** - Identifies unused or commented code blocks
5. **Dependency Updates** - Checks for outdated npm packages
6. **Test Execution** - Runs functional and runtime test suites
7. **Structure Validation** - Verifies project structure integrity
8. **JSON Reporting** - Generates detailed reports for tracking

### AI-Powered Analysis (Optional)

- **OpenAI Code Reviewer** - GPT-4 powered code analysis
- **Best Practices** - React Native 0.82.1 standards
- **Framework Patterns** - Redux Toolkit 2.11.1, Navigation 7.x
- **Security Analysis** - Vulnerability detection
- **Performance Optimization** - Identifies bottlenecks

## Quick Start

### Installation

The AI Agent dependencies are included in `package.json`. Just install:

```bash
npm install
```

### Setup Pre-commit Hooks

Enable automatic checks before each commit:

```bash
npm run prepare
```

This installs Husky and configures the pre-commit hook.

### First Run

Test the AI Agent manually:

```bash
npm run ai:agent
```

This runs all checks and generates a report at `ai-agent-report.json`.

## Components

### 1. Main AI Agent (`scripts/ai-agent/auto-fix.js`)

The core automation script that orchestrates all checks.

**Features:**
- Runs 8 different quality checks
- Applies automatic fixes where possible
- Generates JSON report
- Colored terminal output
- Non-blocking warnings

**Run manually:**
```bash
npm run ai:agent
# or
node scripts/ai-agent/auto-fix.js
```

**Output:**
- Console logs with status indicators (✅/⚠️/❌)
- JSON report: `ai-agent-report.json`

### 2. OpenAI Code Reviewer (`scripts/ai-agent/code-reviewer.js`)

AI-powered code analysis for individual files.

**Features:**
- Static code analysis (always available)
- GPT-4 analysis (requires API key)
- Framework-specific best practices
- Security vulnerability detection
- Performance recommendations

**Usage:**
```bash
npm run ai:review app/screens/HomeScreen.js
# or
node scripts/ai-agent/code-reviewer.js app/components/Button.js
```

**With OpenAI (optional):**
```bash
export OPENAI_API_KEY=sk-your-api-key
npm run ai:review app/screens/LoginScreen.js
```

### 3. GitHub Actions Workflow (`.github/workflows/ai-agent.yml`)

Automated CI/CD integration.

**Triggers:**
- Push to `main` or `dev` branches
- Pull requests to `main` or `dev`

**Actions:**
1. Runs all checks
2. Applies automatic fixes
3. Commits fixes (on push only)
4. Uploads report as artifact
5. Comments on PR (if issues found)

**View Results:**
- Check the "AI Agent" workflow in GitHub Actions
- Download `ai-agent-report.json` from artifacts

### 4. Pre-commit Hook (`.husky/pre-commit`)

Runs before every commit.

**What it does:**
1. Runs `lint-staged` on staged files
2. Checks TypeScript types
3. Runs security audit (warning only)

**Bypass (not recommended):**
```bash
git commit --no-verify
```

## Usage

### Manual Checks

**Run all checks:**
```bash
npm run ai:agent
```

**Review specific file:**
```bash
npm run ai:review app/screens/ProfileScreen.js
```

**Run individual checks:**
```bash
npm run lint -- --fix          # ESLint auto-fix
npx tsc --noEmit              # TypeScript check
npm audit fix                 # Security auto-fix
npm outdated                  # Dependency updates
node scripts/functional-tests.js  # Functional tests
node scripts/runtime-tests.js     # Runtime tests
```

### Pre-commit Workflow

When you commit code:

```bash
git add .
git commit -m "feat: add new feature"
```

The pre-commit hook automatically:
1. Fixes linting issues in staged files
2. Formats code with Prettier
3. Checks TypeScript types
4. Runs security audit

If critical issues are found, the commit will be blocked.

### CI/CD Workflow

When you push or create a PR:

1. GitHub Actions runs AI Agent
2. Checks are executed automatically
3. Report is generated and uploaded
4. Fixes are committed (push only)
5. PR is commented with results

## Configuration

### Package.json Scripts

```json
{
  "scripts": {
    "ai:agent": "node scripts/ai-agent/auto-fix.js",
    "ai:review": "node scripts/ai-agent/code-reviewer.js",
    "prepare": "husky install"
  }
}
```

### Lint-staged Configuration

Configured in `package.json`:

```json
{
  "lint-staged": {
    "app/**/*.{js,jsx,ts,tsx}": [
      "eslint --fix",
      "prettier --write"
    ],
    "*.md": [
      "markdownlint --fix"
    ]
  }
}
```

### Environment Variables

**Optional for OpenAI integration:**

```bash
# Add to .env or export
OPENAI_API_KEY=sk-your-api-key-here
```

**For CI/CD (GitHub Secrets):**
```
OPENAI_API_KEY (optional)
GITHUB_TOKEN (automatically provided)
```

## CI/CD Integration

### GitHub Actions Setup

The workflow is already configured in `.github/workflows/ai-agent.yml`.

**Key Features:**
- Runs on Ubuntu with Node.js 20
- Uses `npm ci` for fast, clean installs
- Continues on non-critical errors
- Auto-commits fixes with `[skip ci]` tag
- Uploads artifacts for 30 days

**Workflow Steps:**
1. Checkout code
2. Setup Node.js
3. Install dependencies
4. Run ESLint auto-fix
5. Check TypeScript
6. Security audit + auto-fix
7. Run test suites
8. Execute AI Agent
9. Upload report
10. Commit fixes (push only)
11. Comment on PR (PR only)

### Artifact Downloads

Download the AI Agent report:

1. Go to GitHub Actions
2. Click on workflow run
3. Download `ai-agent-report` artifact
4. Extract and view `ai-agent-report.json`

## Best Practices

### Development Workflow

1. **Before starting work:**
   ```bash
   npm run ai:agent
   ```
   Fix any existing issues first.

2. **While developing:**
   - Write code following project standards
   - Let pre-commit hook catch issues
   - Review warnings, don't just ignore

3. **Before submitting PR:**
   ```bash
   npm run ai:agent
   npm run ai:review app/path/to/changed-file.js
   ```
   Address all critical issues.

4. **After PR review:**
   - Check CI artifacts for detailed report
   - Fix issues flagged by AI Agent
   - Re-run checks locally

### Code Quality Standards

The AI Agent enforces:

**React Native:**
- Use functional components with hooks
- Provide `key` prop in lists
- Use StyleSheet.create() over inline styles
- Always include keyExtractor in FlatList

**Redux Toolkit:**
- Use createSlice for state management
- Use builder callback for extraReducers (RTK 2.x)
- Never mutate state directly (immer handles this)

**React Navigation:**
- Use useNavigation hook
- Type-safe navigation
- Proper screen options

**Security:**
- No eval() or dangerouslySetInnerHTML
- Use authAxios for all API calls
- Handle errors in async operations
- Validate user inputs

**Performance:**
- Memoize expensive computations
- Use React.memo for pure components
- Optimize FlatList with proper props
- Lazy load heavy components

### When to Skip Checks

**Valid reasons:**
- Emergency hotfix (use `--no-verify`)
- Work in progress commit (fix before PR)
- Known false positive (document in PR)

**Never skip for:**
- "It's too slow"
- "I'll fix it later"
- "It's just a small change"

## Troubleshooting

### Common Issues

#### 1. Pre-commit Hook Fails

**Problem:** Commit is blocked by pre-commit hook

**Solution:**
```bash
# See what failed
git commit -v

# Fix the issues
npm run lint -- --fix

# Try commit again
git commit -m "your message"

# Emergency bypass (not recommended)
git commit --no-verify
```

#### 2. TypeScript Errors

**Problem:** `tsc --noEmit` shows type errors

**Solution:**
```bash
# Run TypeScript check
npx tsc --noEmit

# Fix type errors in reported files
# Add type annotations or fix type mismatches
```

#### 3. Security Vulnerabilities

**Problem:** npm audit shows vulnerabilities

**Solution:**
```bash
# Try automatic fix
npm audit fix

# If that doesn't work
npm audit fix --force

# Manual fixes
npm audit
# Update packages manually
```

#### 4. CI Workflow Fails

**Problem:** GitHub Actions workflow fails

**Solution:**
1. Check workflow logs in GitHub Actions
2. Download ai-agent-report artifact
3. Review failed checks
4. Fix locally and push again

#### 5. OpenAI Review Not Working

**Problem:** AI review doesn't use GPT-4

**Solution:**
```bash
# Check if API key is set
echo $OPENAI_API_KEY

# Set API key
export OPENAI_API_KEY=sk-your-key

# Verify openai package is installed
npm list openai

# Install if missing
npm install --save-dev openai
```

#### 6. Husky Not Installed

**Problem:** Pre-commit hook doesn't run

**Solution:**
```bash
# Install Husky
npm run prepare

# Verify .husky directory exists
ls -la .husky

# Make hook executable
chmod +x .husky/pre-commit
```

### Debug Mode

For more detailed output:

```bash
# Run with verbose logging
DEBUG=* npm run ai:agent

# Check individual scripts
node scripts/ai-agent/auto-fix.js

# Check pre-commit hook manually
.husky/pre-commit
```

### Getting Help

1. **Check the report:**
   ```bash
   cat ai-agent-report.json | json_pp
   ```

2. **Review specific check:**
   - Look at the `checks` array in the report
   - Find the failed check
   - Review `details` and `error` fields

3. **Ask for help:**
   - Include ai-agent-report.json
   - Show the error output
   - Mention what you've tried

## Advanced Usage

### Custom Checks

You can extend `auto-fix.js` with custom checks:

```javascript
// Add to scripts/ai-agent/auto-fix.js

function runCustomCheck() {
  subsection('Custom Check');
  
  try {
    info('Running custom validation...');
    
    // Your check logic here
    const result = execCommand('your-command', { silent: true });
    
    if (result.success) {
      success('Custom check passed');
      addCheckResult('Custom Check', 'passed', {
        message: 'All good',
      });
    } else {
      warn('Custom check has warnings');
      addCheckResult('Custom Check', 'warning', {
        message: 'Issues found',
        details: result.output,
      });
    }
  } catch (err) {
    error(`Custom check failed: ${err.message}`);
    addCheckResult('Custom Check', 'failed', {
      error: err.message,
    });
  }
}

// Add to main()
function main() {
  // ... existing code ...
  runCustomCheck();
  // ... rest of code ...
}
```

### Integration with Other Tools

**SonarQube:**
```bash
# Add to ai-agent workflow
- name: SonarQube Scan
  run: sonar-scanner
```

**CodeClimate:**
```bash
# Add to ai-agent workflow
- name: CodeClimate
  run: cc-test-reporter
```

**Sentry:**
```bash
# Add error tracking
- name: Upload to Sentry
  if: failure()
  run: sentry-cli upload-sourcemaps
```

## Report Format

The `ai-agent-report.json` structure:

```json
{
  "timestamp": "2024-01-15T10:00:00.000Z",
  "summary": {
    "totalChecks": 8,
    "passed": 6,
    "failed": 0,
    "warnings": 2,
    "fixesApplied": 3
  },
  "checks": [
    {
      "name": "ESLint Auto-Fix",
      "status": "passed",
      "timestamp": "2024-01-15T10:00:01.000Z",
      "message": "All linting issues fixed",
      "fixesApplied": 1
    },
    {
      "name": "TypeScript Check",
      "status": "warning",
      "timestamp": "2024-01-15T10:00:02.000Z",
      "message": "Found 2 type errors",
      "errorCount": 2,
      "details": "..."
    }
  ]
}
```

## Conclusion

The AI Agent system helps maintain code quality automatically. It:
- Catches issues early (pre-commit)
- Fixes many issues automatically
- Provides detailed reports
- Integrates with CI/CD
- Supports AI-powered review

For questions or issues, consult this documentation or check the report files.
