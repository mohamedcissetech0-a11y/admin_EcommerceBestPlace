import { Link, useParams } from 'react-router-dom';
import { useGetProductsQuery } from '../../store/api/productsApi';
import { formatPrice } from '../cart/pricing';
import { ProductActions } from './ProductActions';
import { ProductCard } from './ProductCard';

export default function ProductPage() {
  const { id } = useParams();
  const { data = [], isLoading, isError, refetch } = useGetProductsQuery();
  if (isLoading) return <p role="status">Chargement du produit…</p>;
  if (isError) return <button onClick={refetch}>Produit indisponible. Réessayer</button>;

  const product = data.find((p) => p.id === id);
  if (!product) return <p>Ce produit n’existe pas. <Link className="text-brand underline" to="/">Voir le catalogue</Link></p>;
  const similar = data.filter((p) => p.category === product.category && p.id !== product.id).slice(0, 4);

  return (
    <div className="space-y-8">
      <section className="max-w-xl space-y-3 rounded-xl bg-white p-6">
        <p className="text-slate-500">{product.category}</p>
        <h1 className="text-3xl font-bold">{product.name}</h1>
        <p className="text-2xl">{formatPrice(product.price)}</p>
        <p>{product.stock ? `${product.stock} en stock` : 'Actuellement en rupture'}</p>
        <ProductActions product={product} />
      </section>
      <section>
        <h2 className="mb-3 text-xl font-semibold">Produits similaires</h2>
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{similar.map((p) => <ProductCard key={p.id} product={p} />)}</ul>
      </section>
    </div>
  );
}
