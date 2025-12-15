# AI Agent Examples

This directory contains example usage scenarios for the AI Agent system.

## Quick Examples

### 1. Run All Checks

```bash
npm run ai:agent
```

**Output:**
```
🤖 ShareUp AI Agent - Automatic Code Quality Check
================================================================================
ℹ️  Starting comprehensive code analysis...

ESLint Auto-Fix
------------------------------------------------------------
✅ ESLint auto-fix completed successfully

TypeScript Type Checking
------------------------------------------------------------
✅ TypeScript type checking passed

Security Audit
------------------------------------------------------------
✅ No security vulnerabilities found

...

📊 Summary
================================================================================
Total Checks: 8
✅ Passed: 6
⚠️  Warnings: 2
❌ Failed: 0
🔧 Fixes Applied: 3

✅ Report saved to: ai-agent-report.json
```

### 2. Review Specific File

```bash
npm run ai:review app/screens/HomeScreen.js
```

**Output:**
```
🔍 Code Review: app/screens/HomeScreen.js
================================================================================

Static Analysis
------------------------------------------------------------
✅ No obvious issues detected

💡 Recommendations:
  1. Use useNavigation hook for better type safety
  2. Consider memoizing expensive computations

📊 Review Summary
================================================================================
File: app/screens/HomeScreen.js
Issues: 0
Recommendations: 2

✨ Code looks good!
```

### 3. With OpenAI Integration

```bash
export OPENAI_API_KEY=sk-your-api-key
npm run ai:review app/components/Button.js
```

**Output:**
```
🔍 Code Review: app/components/Button.js
================================================================================

Static Analysis
------------------------------------------------------------
✅ No obvious issues detected

AI-Powered Analysis (GPT-4)
------------------------------------------------------------
The Button component follows React Native best practices. Some suggestions:
1. Consider adding accessibility props (accessibilityLabel, accessibilityRole)
2. The disabled state styling could be more prominent
3. Good use of StyleSheet.create() for performance

Overall: Well-structured component with good separation of concerns.
```

## Common Usage Patterns

### Pre-Commit Hook (Automatic)

When you commit, the hook runs automatically:

```bash
git add app/screens/NewFeature.js
git commit -m "feat: add new feature"

🤖 Running AI Agent pre-commit checks...
📘 Checking TypeScript types...
🔒 Running security audit...
✅ Pre-commit checks completed!

[main abc1234] feat: add new feature
 1 file changed, 50 insertions(+)
```

### CI/CD (Automatic on Push)

GitHub Actions runs automatically:
1. Checks out code
2. Runs all AI Agent checks
3. Applies fixes automatically
4. Commits fixes back
5. Uploads report artifact

### Manual Quality Check Before PR

```bash
# Before creating a PR
npm run ai:agent

# Review the report
cat ai-agent-report.json | json_pp

# Fix any issues
npm run lint -- --fix

# Review changed files individually
npm run ai:review app/screens/ChangedScreen.js
```

## Sample Report Structure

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
    },
    {
      "name": "Security Audit",
      "status": "passed",
      "timestamp": "2024-01-15T10:00:03.000Z",
      "message": "No vulnerabilities detected",
      "vulnerabilities": {}
    },
    {
      "name": "Dead Code Detection",
      "status": "passed",
      "timestamp": "2024-01-15T10:00:04.000Z",
      "message": "No dead code patterns found"
    },
    {
      "name": "Dependency Check",
      "status": "warning",
      "timestamp": "2024-01-15T10:00:05.000Z",
      "message": "5 packages can be updated",
      "outdatedCount": 5,
      "packages": [...]
    },
    {
      "name": "Structure Validation",
      "status": "passed",
      "timestamp": "2024-01-15T10:00:06.000Z",
      "message": "All required directories and files present"
    },
    {
      "name": "Functional Tests",
      "status": "passed",
      "timestamp": "2024-01-15T10:00:10.000Z",
      "message": "All functional tests passed"
    },
    {
      "name": "Runtime Tests",
      "status": "passed",
      "timestamp": "2024-01-15T10:00:12.000Z",
      "message": "All runtime tests passed"
    }
  ]
}
```

## Best Practices

### Daily Development
```bash
# Start of day
npm run ai:agent  # Check baseline

# During development
# Pre-commit hook runs automatically

# End of feature
npm run ai:agent  # Final check before PR
```

### Code Review
```bash
# For reviewer
npm run ai:review app/path/to/changed-file.js

# Check multiple files
for file in $(git diff --name-only main...HEAD | grep "app/.*\.js$"); do
  npm run ai:review "$file"
done
```

### Troubleshooting
```bash
# If checks fail
npm run ai:agent  # See what failed

# Fix specific issue
npm run lint -- --fix  # ESLint
npx tsc --noEmit       # TypeScript
npm audit fix          # Security

# Re-run
npm run ai:agent
```

## Integration Scripts

### Run Before Push
```bash
#!/bin/bash
# scripts/pre-push-check.sh

echo "Running AI Agent before push..."
npm run ai:agent

if [ $? -eq 0 ]; then
  echo "✅ All checks passed. Safe to push!"
  exit 0
else
  echo "❌ Some checks failed. Review and fix before pushing."
  exit 1
fi
```

### Scheduled Daily Check
```bash
#!/bin/bash
# cron: 0 9 * * * /path/to/daily-check.sh

cd /path/to/project
npm run ai:agent
if [ $? -ne 0 ]; then
  echo "Daily AI Agent check found issues" | mail -s "AI Agent Alert" dev@example.com
fi
```

## Advanced Examples

### Custom Check Integration
```javascript
// Add custom check to auto-fix.js
function runCustomSecurityCheck() {
  subsection('Custom Security Scan');
  
  // Your custom logic
  const sensitivePatterns = ['password', 'api_key', 'secret'];
  // Scan files...
  
  addCheckResult('Custom Security', 'passed', {
    message: 'No sensitive data in code'
  });
}
```

### OpenAI Custom Prompts
```javascript
// Modify code-reviewer.js for custom analysis
const customPrompt = `
Review this React Native component focusing on:
1. Accessibility (a11y)
2. Internationalization (i18n)
3. Performance optimization
4. Error boundaries

File: ${filePath}
Code: ${code}
`;
```

## See Also

- [Main Documentation](../../docs/AI_AGENT.md)
- [Scripts README](../ai-agent/README.md)
- [Copilot Instructions](../../.github/copilot-instructions.md)
