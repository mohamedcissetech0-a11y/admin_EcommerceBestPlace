import { Link } from 'react-router-dom';
import { useAppSelector } from '../../app/store';
import { useGetProductsQuery } from '../../store/api/productsApi';
import { ProductCard } from './ProductCard';

export default function WishlistPage() {
  const { data = [], isLoading, isError, refetch } = useGetProductsQuery();
  const ids = useAppSelector((s) => s.wishlist);
  if (isLoading) return <p role="status">Chargement des favoris…</p>;
  if (isError) return <button onClick={refetch}>Favoris indisponibles. Réessayer</button>;

  const favorites = data.filter((p) => ids.includes(p.id));
  if (!favorites.length) return <p>Aucun favori pour l’instant. <Link className="text-brand underline" to="/">Voir le catalogue</Link></p>;
  return <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{favorites.map((p) => <ProductCard key={p.id} product={p} />)}</ul>;
}
