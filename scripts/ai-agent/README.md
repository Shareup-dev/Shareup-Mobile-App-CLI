# AI Agent Scripts

This directory contains the AI Agent automation scripts for code quality and security checks.

## Scripts

### auto-fix.js

Main AI agent script that runs comprehensive code quality checks and applies automatic fixes.

**Features:**
- ESLint auto-fix
- TypeScript type checking
- Security audit and auto-fix
- Dead code detection
- Dependency update checks
- Test suite execution
- JSON report generation

**Usage:**
```bash
npm run ai:agent
# or
node scripts/ai-agent/auto-fix.js
```

**Output:**
- Console logs with colored status indicators
- JSON report: `ai-agent-report.json` (in project root)

### code-reviewer.js

AI-powered code review tool for individual files.

**Features:**
- Static code analysis (always available)
- GPT-4 analysis (requires OPENAI_API_KEY)
- React Native best practices
- Redux Toolkit patterns
- Security and performance checks

**Usage:**
```bash
npm run ai:review <file-path>
# or
node scripts/ai-agent/code-reviewer.js app/screens/HomeScreen.js
```

**With OpenAI:**
```bash
export OPENAI_API_KEY=sk-your-api-key
npm run ai:review app/components/Button.js
```

## Documentation

See [docs/AI_AGENT.md](../../docs/AI_AGENT.md) for comprehensive documentation including:
- Installation and setup
- Configuration options
- CI/CD integration
- Best practices
- Troubleshooting

## Quick Start

1. **Run all checks:**
   ```bash
   npm run ai:agent
   ```

2. **Review specific file:**
   ```bash
   npm run ai:review app/screens/LoginScreen.js
   ```

3. **Setup pre-commit hooks:**
   ```bash
   npm run prepare
   ```

## Report Format

The auto-fix script generates a JSON report with:
- Summary statistics (passed, failed, warnings, fixes)
- Individual check results
- Detailed error messages
- Timestamps

Example:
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
  "checks": [...]
}
```

## Integration

These scripts are integrated with:
- **Pre-commit hooks**: `.husky/pre-commit`
- **GitHub Actions**: `.github/workflows/ai-agent.yml`
- **Package.json**: `npm run ai:agent` and `npm run ai:review`

See the full documentation for more details.
