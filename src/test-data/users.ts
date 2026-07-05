import type { User } from '../types/user';

const password = 'secret_sauce';

export const users = {
  standard: {
    username: 'standard_user',
    password,
  },
  lockedOut: {
    username: 'locked_out_user',
    password,
  },
  invalid: {
    username: 'wrong_user',
    password: 'wrong_password',
  },
} satisfies Record<string, User>;
