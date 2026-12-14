import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

export const wishlistSlice = createSlice({
  name: 'wishlist',
  initialState: [] as string[],
  reducers: {
    toggleFavorite: (state, { payload }: PayloadAction<string>) =>
      state.includes(payload) ? state.filter((id) => id !== payload) : [...state, payload],
  },
});
export const { toggleFavorite } = wishlistSlice.actions;
