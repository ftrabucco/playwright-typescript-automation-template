import type { Locator, Page } from '@playwright/test';
import type { CheckoutInformation } from '../types/checkout-information';
import { CheckoutStepTwoPage } from './checkout-step-two.page';

export class CheckoutStepOnePage {
  readonly firstNameInput: Locator;
  readonly lastNameInput: Locator;
  readonly postalCodeInput: Locator;
  readonly continueButton: Locator;
  readonly errorMessage: Locator;

  constructor(private readonly page: Page) {
    this.firstNameInput = page.getByPlaceholder('First Name');
    this.lastNameInput = page.getByPlaceholder('Last Name');
    this.postalCodeInput = page.getByPlaceholder('Zip/Postal Code');
    this.continueButton = page.getByRole('button', { name: 'Continue' });
    this.errorMessage = page.getByTestId('error');
  }

  async continueWith(info: CheckoutInformation): Promise<CheckoutStepTwoPage> {
    await this.firstNameInput.fill(info.firstName);
    await this.lastNameInput.fill(info.lastName);
    await this.postalCodeInput.fill(info.postalCode);
    await this.continueButton.click();
    return new CheckoutStepTwoPage(this.page);
  }

  async continueWithoutInformation(): Promise<this> {
    await this.continueButton.click();
    return this;
  }
}
