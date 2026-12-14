import { Link } from 'react-router-dom';
import type { Product } from '../../types';
import { formatPrice } from '../cart/pricing';
import { ProductActions } from './ProductActions';

export function ProductCard({ product }: { product: Product }) {
  return (
    <li className="flex flex-col gap-2 rounded-xl border border-slate-200 bg-white p-4">
      <p className="text-sm text-slate-500">{product.category}</p>
      <h2 className="flex-1 font-semibold"><Link to={`/produits/${product.id}`} className="hover:underline">{product.name}</Link></h2>
      <p className="text-lg">{formatPrice(product.price)}</p>
      <ProductActions product={product} />
    </li>
  );
}
