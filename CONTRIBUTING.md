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

```
