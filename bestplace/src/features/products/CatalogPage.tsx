import { useState } from 'react';
import { useAppDispatch, useAppSelector } from '../../app/store';
import { useGetProductsQuery } from '../../store/api/productsApi';
import { setQuantity } from '../../store/slices/cartSlice';
import { formatPrice } from '../cart/pricing';

const control = 'rounded-md border border-slate-300 bg-white px-3 py-2';

export default function CatalogPage() {
  const { data = [], isLoading, isError, refetch } = useGetProductsQuery();
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('');
  const [sort, setSort] = useState('');
  const cart = useAppSelector((s) => s.cart);
  const dispatch = useAppDispatch();

  if (isLoading) return <p role="status">Chargement du catalogue…</p>;
  if (isError) return <button className={control} onClick={refetch}>Catalogue indisponible. Réessayer</button>;

  const visible = data.filter((p) => (!category || p.category === category) && p.name.toLowerCase().includes(query.toLowerCase()));
  if (sort) visible.sort((a, b) => (sort === 'asc' ? a.price - b.price : b.price - a.price));

  return (
    <>
      <div className="mb-6 flex flex-wrap gap-3">
        <input className={control} type="search" aria-label="Rechercher" placeholder="Rechercher" value={query} onChange={(e) => setQuery(e.target.value)} />
        <select className={control} aria-label="Catégorie" value={category} onChange={(e) => setCategory(e.target.value)}>
          <option value="">Toutes les catégories</option>
          {[...new Set(data.map((p) => p.category))].map((c) => <option key={c}>{c}</option>)}
        </select>
        <select className={control} aria-label="Tri" value={sort} onChange={(e) => setSort(e.target.value)}>
          <option value="">Tri par défaut</option><option value="asc">Prix croissant</option><option value="desc">Prix décroissant</option>
        </select>
        <p className="self-center text-slate-600">{visible.length} résultat(s)</p>
      </div>
      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {visible.map((p) => {
          const inCart = cart.find((l) => l.productId === p.id)?.quantity ?? 0;
          return (
            <li key={p.id} className="flex flex-col gap-2 rounded-xl border border-slate-200 bg-white p-4">
              <p className="text-sm text-slate-500">{p.category}</p>
              <h2 className="flex-1 font-semibold">{p.name}</h2>
              <p className="text-lg">{formatPrice(p.price)}</p>
              <button disabled={inCart >= p.stock} className="rounded-md bg-brand py-2 text-white disabled:opacity-40"
                onClick={() => dispatch(setQuantity({ productId: p.id, quantity: inCart + 1, stock: p.stock }))}>
                {p.stock === 0 ? 'En rupture' : inCart >= p.stock ? 'Stock maximal atteint' : 'Ajouter au panier'}
              </button>
            </li>
          );
        })}
      </ul>
    </>
  );
}
