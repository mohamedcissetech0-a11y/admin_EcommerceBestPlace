import { useState } from 'react';
import { Card } from '@/components/ui/Card';
import { ProductForm } from '@/features/products/ProductForm';
import { useProducts } from '@/features/products/useProducts';

export function ProductsPage() {
  const { products, upsert, remove } = useProducts();
  const [editingId, setEditingId] = useState<string>();
  const [deletingId, setDeletingId] = useState<string>();
  const [query, setQuery] = useState('');

  const editing = products.find((p) => p.id === editingId);
  const visible = products.filter((p) => p.name.toLowerCase().includes(query.toLowerCase()));

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold">Produits</h1>
      <Card title={editing ? 'Modifier le produit' : 'Nouveau produit'}>
        <ProductForm key={editingId ?? 'new'} product={editing}
          onCancel={() => setEditingId(undefined)}
          onSubmit={(input) => { upsert(input, editingId); setEditingId(undefined); }} />
      </Card>
      <Card title="Catalogue">
        <input type="search" aria-label="Rechercher un produit" placeholder="Rechercher un produit"
          value={query} onChange={(e) => setQuery(e.target.value)}
          className="mb-3 w-full rounded-md border border-line bg-bg px-3 py-2" />
        {visible.length === 0 && <p className="text-muted">{products.length ? 'Aucun produit ne correspond.' : 'Ajoutez votre premier produit avec le formulaire.'}</p>}
        <ul className="divide-y divide-line">
          {visible.map((p) => (
            <li key={p.id} className="flex flex-wrap items-center gap-3 py-3">
              <span className="flex-1 font-medium">{p.name}</span>
              <span>{p.price.toFixed(2)} €</span>
              <span className="text-muted">Stock : {p.stock}</span>
              <button onClick={() => setEditingId(p.id)} className="text-accent">Modifier</button>
              <button onClick={() => (deletingId === p.id ? remove(p.id) : setDeletingId(p.id))}
                onBlur={() => setDeletingId(undefined)}>
                {deletingId === p.id ? 'Confirmer la suppression' : 'Supprimer'}
              </button>
            </li>
          ))}
        </ul>
      </Card>
    </div>
  );
}
