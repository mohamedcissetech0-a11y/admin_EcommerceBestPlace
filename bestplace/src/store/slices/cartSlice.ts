import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { CartLine } from '../../types';

export const cartSlice = createSlice({
  name: 'cart',
  initialState: [] as CartLine[],
  reducers: {
    // Une quantité nulle retire la ligne ; le stock sert de plafond.
    setQuantity(state, { payload }: PayloadAction<CartLine & { stock: number }>) {
      const quantity = Math.max(0, Math.min(payload.quantity, payload.stock));
      const others = state.filter((l) => l.productId !== payload.productId);
      if (quantity === 0) return others;
      const line = state.find((l) => l.productId === payload.productId);
      if (!line) return [...state, { productId: payload.productId, quantity }];
      line.quantity = quantity;
    },
  },
});
export const { setQuantity } = cartSlice.actions;
