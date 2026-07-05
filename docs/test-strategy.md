# Test Strategy

## Scope

The suite covers representative SauceDemo flows:

- login success and login errors
- inventory sorting
- cart add/remove
- checkout validation and happy path

## Reliability

- Use locators and Playwright auto-waiting.
- Avoid `waitForTimeout`.
- Keep tests independent.
- Use generated data only where it adds value.
- Capture traces, screenshots and videos on failure.

## Test Selection

Tags are part of the test titles:

```bash
npm run test:smoke
npx playwright test --grep @checkout
```

## Parallel Execution

Playwright Test runs tests in workers. The template uses `fullyParallel: true`, so tests must avoid
shared mutable state.

Control workers:

```bash
npx playwright test --workers=2
```

Debug with a single worker:

```bash
npx playwright test --workers=1 --headed
```

## CI

CI runs:

- install dependencies
- install browsers
- typecheck
- lint
- format check
- smoke tests
- upload Playwright report and test results
