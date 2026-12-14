import { useAppDispatch, useAppSelector } from '../../app/store';
import { setQuantity } from '../../store/slices/cartSlice';
import { toggleFavorite } from '../../store/slices/wishlistSlice';
import type { Product } from '../../types';

export function ProductActions({ product }: { product: Product }) {
  const { id, stock } = product;
  const inCart = useAppSelector((s) => s.cart.find((l) => l.productId === id)?.quantity ?? 0);
  const isFavorite = useAppSelector((s) => s.wishlist.includes(id));
  const dispatch = useAppDispatch();

  return (
    <div className="flex gap-2">
      <button disabled={inCart >= stock} className="flex-1 rounded-md bg-brand px-3 py-2 text-white disabled:opacity-40"
        onClick={() => dispatch(setQuantity({ productId: id, quantity: inCart + 1, stock }))}>
        {stock === 0 ? 'En rupture' : inCart >= stock ? 'Stock maximal atteint' : 'Ajouter au panier'}
      </button>
      <button aria-pressed={isFavorite} aria-label={`Favori : ${product.name}`} className="size-10 rounded-md border border-slate-300 text-xl text-deal"
        onClick={() => dispatch(toggleFavorite(id))}>
        {isFavorite ? '♥' : '♡'}
      </button>
    </div>
  );
}
