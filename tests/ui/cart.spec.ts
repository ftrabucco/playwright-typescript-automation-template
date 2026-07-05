import { test, expect } from '../../src/fixtures/test';
import { users } from '../../src/test-data/users';

test.describe('Cart', () => {
  test('user can remove a product from the cart @cart', async ({ loginPage }) => {
    const inventoryPage = await (await loginPage.open()).loginAs(users.standard);

    const cartPage = await inventoryPage
      .addProductToCart('Sauce Labs Backpack')
      .then((page) => page.openCart());

    await cartPage.removeProduct('Sauce Labs Backpack');

    await expect(cartPage.cartItems).toHaveCount(0);
  });
});
