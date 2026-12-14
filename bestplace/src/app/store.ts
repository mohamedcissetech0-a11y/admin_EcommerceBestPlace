import { configureStore } from '@reduxjs/toolkit';
import { useDispatch, useSelector } from 'react-redux';
import { baseApi } from '../store/api/baseApi';
import { cartSlice } from '../store/slices/cartSlice';
import type { CartLine } from '../types';

function loadCart(): CartLine[] {
  try {
    const data: unknown = JSON.parse(localStorage.getItem('cart') ?? '[]');
    return Array.isArray(data) ? (data as CartLine[]) : [];
  } catch {
    return [];
  }
}

export const store = configureStore({
  reducer: { cart: cartSlice.reducer, [baseApi.reducerPath]: baseApi.reducer },
  preloadedState: { cart: loadCart() },
  middleware: (getDefault) => getDefault().concat(baseApi.middleware),
});
store.subscribe(() => localStorage.setItem('cart', JSON.stringify(store.getState().cart)));

export const useAppDispatch = useDispatch.withTypes<typeof store.dispatch>();
export const useAppSelector = useSelector.withTypes<ReturnType<typeof store.getState>>();
