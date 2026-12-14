import { expect, it } from 'vitest';
import { toggleFavorite, wishlistSlice } from './wishlistSlice';

it('ajoute puis retire un favori', () => {
  const added = wishlistSlice.reducer([], toggleFavorite('a'));
  expect(added).toEqual(['a']);
  expect(wishlistSlice.reducer(added, toggleFavorite('a'))).toEqual([]);
});
