# Fixtures

Fixtures are reusable test dependencies created and managed by Playwright Test.

They let a test declare what it needs instead of manually creating setup objects inside the test
body.

## Native Fixtures

Playwright provides built-in fixtures such as:

- `page`
- `context`
- `browser`
- `request`
- `browserName`

Example:

```ts
import { test, expect } from '@playwright/test';

test('example', async ({ page }) => {
  await page.goto('/');
  await expect(page).toHaveTitle(/Swag Labs/);
});
```

In that example, `page` is created by Playwright. The test only asks for it.

## Custom Fixtures

This template defines custom fixtures in `src/fixtures/test.ts`:

```ts
type TestFixtures = {
  loginPage: LoginPage;
  checkoutInfo: CheckoutInformation;
};
```

`TestFixtures` is not a Playwright type. It is a project type that describes the extra fixtures this
framework adds on top of Playwright's native fixtures.

Then the framework extends Playwright's base `test`:

```ts
export const test = base.extend<TestFixtures>({
  loginPage: async ({ page }, use) => {
    await use(new LoginPage(page));
  },
  checkoutInfo: async ({}, use) => {
    await use(buildCheckoutInformation());
  },
});
```

This creates a project-specific `test` object that knows how to provide:

- `loginPage`
- `checkoutInfo`

Specs import this project-specific `test`:

```ts
import { test, expect } from '../../src/fixtures/test';
```

## How Injection Works

When a test declares this:

```ts
test('standard user can log in', async ({ loginPage }) => {
  // test body
});
```

Playwright sees that the test needs `loginPage`, finds the fixture definition, creates the
`LoginPage` instance and passes it into the test.

That is lightweight dependency injection:

- the test declares what it needs
- Playwright creates it
- TypeScript checks the fixture type
- each test receives isolated fixture instances

## The Role Of `use`

The `use` callback hands the fixture value to the test:

```ts
loginPage: async ({ page }, use) => {
  await use(new LoginPage(page));
};
```

Code before `use(...)` is setup. Code after `use(...)` would be teardown.

Example:

```ts
myFixture: async ({}, use) => {
  const resource = await createResource();
  await use(resource);
  await cleanupResource(resource);
};
```

## Why This Template Does Not Use `BaseTest`

In the Java template, JUnit owns the lifecycle, so the framework needs classes like `BaseTest` to
create sessions, pages and artifacts.

In TypeScript, Playwright Test already owns that lifecycle through fixtures, workers, projects and
reporting. Creating a custom `BaseTest` would duplicate runner responsibilities.

This template uses fixtures instead because they are:

- native to Playwright Test
- typed
- isolated per test
- composable
- parallel-safe by design
