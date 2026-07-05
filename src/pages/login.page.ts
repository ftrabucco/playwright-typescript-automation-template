import type { Locator, Page } from '@playwright/test';
import type { User } from '../types/user';
import { InventoryPage } from './inventory.page';

export class LoginPage {
  readonly usernameInput: Locator;
  readonly passwordInput: Locator;
  readonly loginButton: Locator;
  readonly errorMessage: Locator;

  constructor(private readonly page: Page) {
    this.usernameInput = page.getByPlaceholder('Username');
    this.passwordInput = page.getByPlaceholder('Password');
    this.loginButton = page.getByRole('button', { name: 'Login' });
    this.errorMessage = page.getByTestId('error');
  }

  async open(): Promise<this> {
    await this.page.goto('/');
    return this;
  }

  async loginAs(user: User): Promise<InventoryPage> {
    await this.submit(user);
    return new InventoryPage(this.page);
  }

  async submitInvalidLogin(user: User): Promise<this> {
    await this.submit(user);
    return this;
  }

  private async submit(user: User): Promise<void> {
    await this.usernameInput.fill(user.username);
    await this.passwordInput.fill(user.password);
    await this.loginButton.click();
  }
}
