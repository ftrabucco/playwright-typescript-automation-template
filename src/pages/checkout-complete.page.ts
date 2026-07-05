import type { Locator, Page } from '@playwright/test';

export class CheckoutCompletePage {
  readonly confirmationTitle: Locator;

  constructor(page: Page) {
    this.confirmationTitle = page.getByText('Thank you for your order!');
  }
}
