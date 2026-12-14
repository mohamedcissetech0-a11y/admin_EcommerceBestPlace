import { Link } from 'react-router-dom';
import { useAppDispatch, useAppSelector } from '../../app/store';
import { useGetProductsQuery } from '../../store/api/productsApi';
import { setQuantity } from '../../store/slices/cartSlice';
import { computeTotals, formatPrice } from './pricing';

export default function CartPage() {
  const { data = [], isLoading, isError, refetch } = useGetProductsQuery();
  const cart = useAppSelector((s) => s.cart);
  const dispatch = useAppDispatch();

  if (isLoading) return <p role="status">Chargement du panier…</p>;
  if (isError) return <button onClick={refetch}>Panier indisponible. Réessayer</button>;

  const lines = cart.flatMap(({ productId, quantity }) => {
    const product = data.find((p) => p.id === productId);
    return product ? [{ ...product, quantity }] : [];
  });
  if (!lines.length) return <p>Votre panier est vide. <Link className="text-brand underline" to="/">Voir le catalogue</Link></p>;
  const totals = computeTotals(lines);

  return (
    <div className="mx-auto max-w-2xl rounded-xl bg-white p-5">
      <ul className="divide-y divide-slate-200">
        {lines.map((l) => {
          const change = (quantity: number) => dispatch(setQuantity({ productId: l.id, quantity, stock: l.stock }));
          return (
            <li key={l.id} className="flex flex-wrap items-center gap-3 py-3">
              <span className="flex-1">{l.name}</span>
              <button aria-label={`Diminuer ${l.name}`} className="size-9 rounded border" onClick={() => change(l.quantity - 1)}>−</button>
              <span>{l.quantity}</span>
              <button aria-label={`Augmenter ${l.name}`} className="size-9 rounded border disabled:opacity-40" disabled={l.quantity >= l.stock} onClick={() => change(l.quantity + 1)}>+</button>
              <span className="w-24 text-right">{formatPrice(l.price * l.quantity)}</span>
              <button className="text-deal" onClick={() => change(0)}>Retirer</button>
            </li>
          );
        })}
      </ul>
      <p className="mt-4 text-right">Livraison : {formatPrice(totals.shipping)}</p>
      <p className="text-right text-xl font-bold">Total : {formatPrice(totals.total)}</p>
    </div>
  );
}
