import { test as base } from '@playwright/test';
import { buildCheckoutInformation } from '../test-data/checkout-data';
import type { CheckoutInformation } from '../types/checkout-information';
import { LoginPage } from '../pages/login.page';

type TestFixtures = {
  loginPage: LoginPage;
  checkoutInfo: CheckoutInformation;
};

export const test = base.extend<TestFixtures>({
  loginPage: async ({ page }, use) => {
    await use(new LoginPage(page));
  },
  checkoutInfo: async ({}, use) => {
    await use(buildCheckoutInformation());
  },
});

export { expect } from '@playwright/test';
