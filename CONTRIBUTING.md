# Contributing

Thanks for helping improve Shareup Mobile App CLI. Keep changes small and focused. Use the commands below to validate your work locally.

Local checks

1. Install dependencies

````bash
npm ci

```bash

1. Run lint

```bash
npx eslint . --ext .js,.jsx,.ts,.tsx

```bash

1. Run tests

```bash
npm test -- --runInBand

```bash

Branching and PRs

- Create a feature branch from `dev` or the appropriate integration branch.
- Keep commits small and descriptive (file-by-file changes are preferred).
- Open a PR against `dev` and ensure CI passes before merging.
- If CI fails, fetch the failing job logs, fix the smallest possible unit (config/mocks/code), and push a new commit.

Code style

- ESLint with the repository `eslint.config.cjs` is the source of truth.
- We intentionally avoid UI/UX changes in infra PRs; if you must change UI, explain why in the PR body and include screenshots.

Thanks — the maintainers

```markdown
# Contributing to ShareUp Mobile

Thanks for contributing! Small steps and focused pull requests are preferred.

Guidelines
- Branches: create topic branches off `dev`, name like `feat/describe-thing` or `fix/bug-desc`.
- PRs: target `dev` branch, include tests or reproduce steps for bugs.
- Linting: run `npm run lint` before opening PR. Fix lint issues or explain why a rule is intentionally disabled.
- Tests: add unit tests for new logic where sensible. Run `npm test` locally.

Code style
- Follow existing project style. ESLint config is provided.
- Keep UI/UX unchanged unless the PR explicitly updates screens.

CI
- A GitHub Actions workflow runs lint and tests on PRs. Fix any reported issues before merging.

```text
````
