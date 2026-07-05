import { test, expect } from '../../src/fixtures/test';
import { users } from '../../src/test-data/users';

test.describe('Checkout', () => {
  test('standard user can buy a product @smoke @checkout', async ({ loginPage, checkoutInfo }) => {
    const inventoryPage = await (await loginPage.open()).loginAs(users.standard);

    const cartPage = await inventoryPage
      .addProductToCart('Sauce Labs Backpack')
      .then((page) => page.openCart());
    const checkoutStepOnePage = await cartPage.checkout();
    const checkoutStepTwoPage = await checkoutStepOnePage.continueWith(checkoutInfo);
    const checkoutCompletePage = await checkoutStepTwoPage.finish();

    await expect(checkoutCompletePage.confirmationTitle).toBeVisible();
  });

  test('checkout requires customer information @checkout', async ({ loginPage }) => {
    const inventoryPage = await (await loginPage.open()).loginAs(users.standard);

    const cartPage = await inventoryPage
      .addProductToCart('Sauce Labs Backpack')
      .then((page) => page.openCart());
    const checkoutStepOnePage = await cartPage.checkout();

    await checkoutStepOnePage.continueWithoutInformation();

    await expect(checkoutStepOnePage.errorMessage).toContainText('First Name is required');
  });
});
