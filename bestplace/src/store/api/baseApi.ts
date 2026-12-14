import { createApi, fetchBaseQuery, type BaseQueryFn, type FetchBaseQueryError } from '@reduxjs/toolkit/query/react';
import { products } from '../../services/mock/products';

const mockRoutes: Record<string, unknown> = { '/products': products };

const mockQuery: BaseQueryFn<string, unknown, FetchBaseQueryError> = async (url) => {
  await new Promise((resolve) => setTimeout(resolve, 400));
  return url in mockRoutes
    ? { data: mockRoutes[url] }
    : { error: { status: 404, data: 'Ressource introuvable' } };
};

const realQuery = fetchBaseQuery({ baseUrl: import.meta.env.VITE_API_BASE_URL, credentials: 'include' });

export const baseApi = createApi({
  baseQuery: import.meta.env.VITE_USE_MOCK === 'false' ? (realQuery as typeof mockQuery) : mockQuery,
  endpoints: () => ({}),
});
