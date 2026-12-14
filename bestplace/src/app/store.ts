import { configureStore } from '@reduxjs/toolkit';
import { useDispatch, useSelector } from 'react-redux';
import { baseApi } from '../store/api/baseApi';
import { cartSlice } from '../store/slices/cartSlice';
import { wishlistSlice } from '../store/slices/wishlistSlice';
import type { CartLine } from '../types';

function loadList<T>(key: string): T[] {
  try {
    const data: unknown = JSON.parse(localStorage.getItem(key) ?? '[]');
    return Array.isArray(data) ? (data as T[]) : [];
  } catch {
    return [];
  }
}

export const store = configureStore({
  reducer: { cart: cartSlice.reducer, wishlist: wishlistSlice.reducer, [baseApi.reducerPath]: baseApi.reducer },
  preloadedState: { cart: loadList<CartLine>('cart'), wishlist: loadList<string>('wishlist') },
  middleware: (getDefault) => getDefault().concat(baseApi.middleware),
});
store.subscribe(() => {
  const { cart, wishlist } = store.getState();
  localStorage.setItem('cart', JSON.stringify(cart));
  localStorage.setItem('wishlist', JSON.stringify(wishlist));
});

export const useAppDispatch = useDispatch.withTypes<typeof store.dispatch>();
export const useAppSelector = useSelector.withTypes<ReturnType<typeof store.getState>>();
