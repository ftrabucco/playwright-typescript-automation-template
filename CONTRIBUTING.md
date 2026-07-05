# Contributing

## Guidelines

- Keep tests independent and parallel-safe.
- Prefer user-facing locators and `data-test` attributes.
- Keep selectors inside Page Objects.
- Add tags to test titles when they are useful for selection.
- Run typecheck, lint, format check and relevant tests before opening a PR.

## Local Checks

```bash
npm run typecheck
npm run lint
npm run format:check
npm test
```
