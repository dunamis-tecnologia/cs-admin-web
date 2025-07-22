import { getOidc } from '@/oidc';
import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import { ApiTags } from '@/features/types';
import { RootState } from '@/store';

export const baseUrl = 'https://api.ludolabs.rocks/api/v1';

export const fetchWithAuth = async () => {
  const oidc = await getOidc();
  if (oidc.isUserLoggedIn) {
    const { accessToken } = oidc.getTokens();
    return accessToken;
  }
};

export const apiSlice = createApi({
  reducerPath: 'api',
    baseQuery: fetchBaseQuery({
    baseUrl,
    prepareHeaders: async (headers, { getState }) => {
      const token = await fetchWithAuth();
      if (token) {
        headers.set('Authorization', `Bearer ${token}`);
      }
      const state = getState() as RootState;
      const tenantId = state.selectedTenant?.tenantId;
      if (tenantId) {
        headers.set('X-Tenant-ID', tenantId);
      }

      return headers;
    },
  }),
  tagTypes: ['Companies', 'Tenants', 'Materials', 'PDV', 'Points', 'Stocks', 'UserStocks'] as ApiTags[],
  endpoints: () => ({}),
});
