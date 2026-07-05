# Architecture

The framework follows a small, explicit structure designed for reuse.

## Core Decisions

- Use Playwright Test as the runner instead of building a custom lifecycle layer.
- Keep selectors and UI behavior inside Page Objects.
- Use fixtures for reusable setup and generated test data.
- Keep tests focused on business behavior and assertions.
- Prefer Playwright-native reports, traces, screenshots and videos.

## Test Flow

```text
Spec
  -> custom fixture
    -> Page Object
      -> Playwright locator/action/assertion
        -> HTML report, trace, screenshot/video on failure
```

## Page Objects

Page Objects expose business-readable actions and return the current or next page.

Example:

```ts
const inventoryPage = await (await loginPage.open()).loginAs(users.standard);
const cartPage = await inventoryPage
  .addProductToCart('Sauce Labs Backpack')
  .then((page) => page.openCart());
```

The goal is to keep tests readable while hiding selectors and page-specific behavior.

## Fixtures

The project extends Playwright's base `test` with reusable fixtures:

- `loginPage`
- `checkoutInfo`

This keeps setup type-safe and composable without creating a custom `BaseTest` class.

More detail: [fixtures.md](fixtures.md).

## Reporting

The default report is Playwright HTML. Traces are retained on failure and can be opened directly from
the report. This is one of the main benefits of the TypeScript runner compared with the Java stack.
