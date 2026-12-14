import type { Product } from '../../types';
import { baseApi } from './baseApi';

export const productsApi = baseApi.injectEndpoints({
  endpoints: (build) => ({ getProducts: build.query<Product[], void>({ query: () => '/products' }) }),
});
export const { useGetProductsQuery } = productsApi;
