import { test, expect } from '../../src/fixtures/test';
import { users } from '../../src/test-data/users';

test.describe('Login', () => {
  test('standard user can log in @smoke @login', async ({ loginPage }) => {
    const inventoryPage = await (await loginPage.open()).loginAs(users.standard);

    await inventoryPage.expectLoaded();
    await expect(inventoryPage.productNames).toHaveCount(6);
  });

  test('locked out user sees an access error @login', async ({ loginPage }) => {
    await (await loginPage.open()).submitInvalidLogin(users.lockedOut);

    await expect(loginPage.errorMessage).toContainText('Sorry, this user has been locked out');
  });

  test('invalid credentials show an authentication error @login', async ({ loginPage }) => {
    await (await loginPage.open()).submitInvalidLogin(users.invalid);

    await expect(loginPage.errorMessage).toContainText('Username and password do not match');
  });
});
