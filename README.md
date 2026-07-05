# Playwright TypeScript Automation Template

Reusable E2E automation template built with Playwright Test and TypeScript. SauceDemo is used as
the sample application so this repository can be compared directly with the Java + Playwright
template.

## Purpose

This project demonstrates SDET/QA Automation framework design with Playwright's native TypeScript
runner:

- typed Page Objects
- custom fixtures with `test.extend`
- generated test data with Faker
- Playwright HTML report, traces, screenshots and videos
- cross-browser projects for Chromium, Firefox and WebKit
- parallel execution through Playwright workers
- ESLint, Prettier and TypeScript strict checks
- GitHub Actions CI and Dependabot

## Tech Stack

- TypeScript
- Playwright Test
- Faker
- ESLint
- Prettier
- GitHub Actions

## Project Structure

```text
src/
  config/       environment configuration
  fixtures/     custom Playwright fixtures
  pages/        Page Objects
  test-data/    users and generated data builders
  types/        shared domain types
tests/
  ui/           UI specs grouped by feature
docs/           architecture and strategy notes
```

## Setup

Install dependencies:

```bash
npm install
```

Install browsers:

```bash
npm run install:browsers
```

Run the full suite:

```bash
npm test
```

Run smoke tests:

```bash
npm run test:smoke
```

Run headed:

```bash
npm run test:headed
```

Debug with Playwright Inspector:

```bash
npm run test:debug
```

Open the HTML report:

```bash
npm run test:report
```

## Useful Commands

Run a single spec:

```bash
npx playwright test tests/ui/login.spec.ts
```

Run a single test by title:

```bash
npx playwright test -g "standard user can log in"
```

Run a specific browser project:

```bash
npx playwright test --project=chromium
```

Control parallel workers:

```bash
npx playwright test --workers=2
```

Run one worker with the browser visible:

```bash
npx playwright test tests/ui/login.spec.ts --workers=1 --headed
```

## Quality Gates

```bash
npm run typecheck
npm run lint
npm run format:check
```

## Configuration

The default base URL is `https://www.saucedemo.com`.

Override it with:

```bash
BASE_URL=https://www.saucedemo.com npm test
```

Playwright evidence defaults are configured in `playwright.config.ts`:

- screenshots: only on failure
- traces: retain on failure
- videos: retain on failure
- HTML report: generated after each run

## Portfolio Notes

This repository is intended to demonstrate TypeScript-first Playwright framework design. Unlike the
Java template, this project uses the official Playwright Test runner as the framework backbone:

- fixtures replace most custom base-test lifecycle code
- workers provide parallel execution
- projects provide browser/device matrices
- built-in reporters provide HTML reports and CI artifacts
- traces are linked directly from the Playwright report

More detail:

- [Architecture](docs/architecture.md)
- [Test strategy](docs/test-strategy.md)
- [Java vs TypeScript](docs/java-vs-typescript.md)
