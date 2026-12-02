import { apiEndpoints } from './api-endpoints';

declare const CREDITO_API_BASE_URL: string | undefined;

export const environment = {
  production: true,
  salesCreditBaseApi:
    typeof CREDITO_API_BASE_URL === 'string' ? CREDITO_API_BASE_URL : '/api/v1',

  ...apiEndpoints,
};
