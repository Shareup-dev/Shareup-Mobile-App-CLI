# Security Triage Plan

This branch is a tracked place to coordinate remediation of the dependency vulnerabilities reported on the repository (currently ~98 alerts). The intent is to do small, safe upgrades with tests and CI passing.

Scope and prioritization

- Step 1: Identify all vulnerabilities and prioritize by severity (critical > high > moderate > low). Focus on critical/high first.
- Step 2: For each vulnerable package, determine if a direct dependency can be upgraded (preferred) or whether the fix must come from a transitive dependency (then plan upgrade of the top-level package that pulls it in).
- Step 3: For risky upgrades (major versions), create dedicated branches and run full tests and smoke integration tests.

Workflow

1. Run `npm audit --json` and save the report in `security/audit-<date>.json`.
2. Create a small PR per package or per group of related packages (e.g., all build-tooling deps together). Keep changes minimal.
3. Run test suite + integration smoke tests (`scripts/integration/auth_profile_smoke.js`) for each PR.
4. If an upgrade breaks, create a rollback PR (or pin the previous working version) and escalate.

Deliverables

- `security/` folder with `audit-*.json` reports and a small changelog of what's been upgraded.
- A short summary PR for each batch upgrade with rationale and test results.

Notes

- Avoid bulk `npm audit fix --force` on main branches — it can introduce breaking changes. Prefer manual, reviewable PRs.
- If a package is abandoned, consider replacing it with an actively maintained alternative.
