import { useEffect, useState } from 'react';
import { productRepository, type Product, type ProductInput } from './productRepository';

export function useProducts() {
  const [products, setProducts] = useState<Product[]>(() => productRepository.list());

  useEffect(() => productRepository.save(products), [products]);

  const upsert = (input: ProductInput, id?: string) =>
    setProducts((all) =>
      id
        ? all.map((p) => (p.id === id ? { ...input, id } : p))
        : [...all, { ...input, id: crypto.randomUUID() }],
    );
  const remove = (id: string) => setProducts((all) => all.filter((p) => p.id !== id));

  return { products, upsert, remove };
}
