import { useState } from 'react';
import { useGetProductsQuery } from '../../store/api/productsApi';
import { ProductCard } from './ProductCard';

const control = 'rounded-md border border-slate-300 bg-white px-3 py-2';

export default function CatalogPage() {
  const { data = [], isLoading, isError, refetch } = useGetProductsQuery();
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('');
  const [sort, setSort] = useState('');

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
        {visible.map((p) => <ProductCard key={p.id} product={p} />)}
      </ul>
    </>
  );
}
