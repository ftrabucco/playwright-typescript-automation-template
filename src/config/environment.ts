type EnvironmentConfig = {
  baseUrl: string;
};

export function getEnvironmentConfig(): EnvironmentConfig {
  return {
    baseUrl: process.env.BASE_URL ?? 'https://www.saucedemo.com',
  };
}
