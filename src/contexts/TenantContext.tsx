import { setTenantId as setTenantIdAction } from '@features/states/selectedTenantState';
import { useOidc } from '@/oidc';
import { apiSlice } from '@/services/apiSlice';
import React, { createContext, useCallback, useEffect, useState } from 'react';
import { useDispatch } from 'react-redux';
import { useGetTenantsQuery } from '@/features/tenantsApiSlice';

export interface TenantOption {
  value: string;
  label: string;
}

export interface TenantContextProps {
  tenantId: string;
  setTenantId: (tenantId: string) => void;
  tenantOptions: TenantOption[];
}

export const TenantContext = createContext<TenantContextProps | undefined>(undefined);

export const TenantProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { decodedIdToken } = useOidc();
  const dispatch = useDispatch();
  const [tenantId, setTenantIdState] = useState<string>('');
  const [tenantOptions, setTenantOptions] = useState<TenantOption[]>([]);

  const { data: companies } = useGetTenantsQuery(undefined, {
    skip: !decodedIdToken,
  });

  const setTenantId = useCallback(
    (id: string) => {
      if (id !== tenantId) {
        setTenantIdState(id);
        dispatch(setTenantIdAction(id));
        dispatch(apiSlice.util.resetApiState());
      }
    },
    [dispatch, tenantId],
  );

  useEffect(() => {
    if (companies && Array.isArray(companies)) {
      const options = companies.map((empresa) => ({
        value: empresa.label,
        label: empresa.value,
      }));

      setTenantOptions(options);

      if (!tenantId && options.length > 0) {
        const defaultTenant =
          options.find((opt) => companies.find((c) => c.label === opt.value)?.isDefault) ||
          options[0];
        setTenantIdState(defaultTenant.value);
        dispatch(setTenantIdAction(defaultTenant.value));
      }
    }
  }, [companies, tenantId, dispatch]);

  // Remover lógica antiga baseada em decodedIdToken.empresas

  return (
    <TenantContext.Provider value={{ tenantId, setTenantId, tenantOptions }}>
      {children}
    </TenantContext.Provider>
  );
};
