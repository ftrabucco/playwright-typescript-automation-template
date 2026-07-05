import type { Locator, Page } from '@playwright/test';
import { expect } from '@playwright/test';
import type { SortOption } from '../types/sort-option';
import { CartPage } from './cart.page';

export class InventoryPage {
  readonly title: Locator;
  readonly productNames: Locator;
  readonly productPrices: Locator;
  readonly cartLink: Locator;
  readonly sortSelect: Locator;

  constructor(private readonly page: Page) {
    this.title = page.getByText('Products');
    this.productNames = page.getByTestId('inventory-item-name');
    this.productPrices = page.getByTestId('inventory-item-price');
    this.cartLink = page.getByTestId('shopping-cart-link');
    this.sortSelect = page.getByTestId('product-sort-container');
  }

  async expectLoaded(): Promise<void> {
    await expect(this.title).toBeVisible();
  }

  async addProductToCart(productName: string): Promise<this> {
    await this.page
      .locator('[data-test="inventory-item"]')
      .filter({ has: this.page.getByText(productName) })
      .getByRole('button', { name: 'Add to cart' })
      .click();
    return this;
  }

  async removeProductFromCart(productName: string): Promise<this> {
    await this.page
      .locator('[data-test="inventory-item"]')
      .filter({ has: this.page.getByText(productName) })
      .getByRole('button', { name: 'Remove' })
      .click();
    return this;
  }

  async sortBy(option: SortOption): Promise<this> {
    await this.sortSelect.selectOption(option);
    return this;
  }

  async productNameTexts(): Promise<string[]> {
    return this.productNames.allTextContents();
  }

  async productPriceValues(): Promise<number[]> {
    const prices = await this.productPrices.allTextContents();
    return prices.map((price) => Number(price.replace('$', '')));
  }

  async openCart(): Promise<CartPage> {
    await this.cartLink.click();
    return new CartPage(this.page);
  }
}
