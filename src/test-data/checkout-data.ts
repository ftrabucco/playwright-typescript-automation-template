import { faker } from '@faker-js/faker';
import type { CheckoutInformation } from '../types/checkout-information';

export function buildCheckoutInformation(): CheckoutInformation {
  return {
    firstName: faker.person.firstName(),
    lastName: faker.person.lastName(),
    postalCode: faker.location.zipCode(),
  };
}
