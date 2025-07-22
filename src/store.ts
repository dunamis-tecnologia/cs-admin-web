import { configureStore } from '@reduxjs/toolkit';
import { apiSlice } from '@/services/apiSlice';
import { tenantsApiSlice } from '@/features/tenantsApiSlice';
import selectedRowsReducer from '@/features/selectedRowsSlice';
import selectedTenantReducer from '@features/states/selectedTenantState';
import { indicadoresApiSlice } from '@features/indicatorsApiSlice';

export const store = configureStore({
  reducer: {
    [apiSlice.reducerPath]: apiSlice.reducer,
    indicadores: indicadoresApiSlice.reducer,
    tenants: tenantsApiSlice.reducer,
    selectedRows: selectedRowsReducer,
    selectedTenant: selectedTenantReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(apiSlice.middleware),
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
