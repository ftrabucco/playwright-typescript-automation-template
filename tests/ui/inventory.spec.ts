import { test, expect } from '../../src/fixtures/test';
import { users } from '../../src/test-data/users';
import { SortOption } from '../../src/types/sort-option';

test.describe('Inventory', () => {
  test('user can add and remove a product from inventory @inventory', async ({ loginPage }) => {
    const inventoryPage = await (await loginPage.open()).loginAs(users.standard);

    await inventoryPage.addProductToCart('Sauce Labs Backpack');
    await expect(inventoryPage.cartLink).toHaveText('1');

    await inventoryPage.removeProductFromCart('Sauce Labs Backpack');
    await expect(inventoryPage.cartLink).toHaveText('');
  });

  test('products can be sorted by price from low to high @smoke @inventory', async ({
    loginPage,
  }) => {
    const inventoryPage = await (await loginPage.open()).loginAs(users.standard);

    await inventoryPage.sortBy(SortOption.PriceAscending);

    const prices = await inventoryPage.productPriceValues();
    expect(prices).toEqual([...prices].sort((left, right) => left - right));
  });

  test('products can be sorted by name from Z to A @inventory', async ({ loginPage }) => {
    const inventoryPage = await (await loginPage.open()).loginAs(users.standard);

    await inventoryPage.sortBy(SortOption.NameDescending);

    const names = await inventoryPage.productNameTexts();
    expect(names).toEqual([...names].sort().reverse());
  });
});
