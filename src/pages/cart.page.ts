import type { Locator, Page } from '@playwright/test';
import { CheckoutStepOnePage } from './checkout-step-one.page';

export class CartPage {
  readonly cartItems: Locator;
  readonly checkoutButton: Locator;

  constructor(private readonly page: Page) {
    this.cartItems = page.getByTestId('inventory-item');
    this.checkoutButton = page.getByRole('button', { name: 'Checkout' });
  }

  async removeProduct(productName: string): Promise<this> {
    await this.page
      .locator('[data-test="inventory-item"]')
      .filter({ has: this.page.getByText(productName) })
      .getByRole('button', { name: 'Remove' })
      .click();
    return this;
  }

  async checkout(): Promise<CheckoutStepOnePage> {
    await this.checkoutButton.click();
    return new CheckoutStepOnePage(this.page);
  }
}
