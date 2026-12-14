import type { FormEvent } from 'react';
import type { Product, ProductInput } from './productRepository';

interface Props { product?: Product; onSubmit: (input: ProductInput) => void; onCancel: () => void }

const field = 'mt-1 w-full rounded-md border border-line bg-bg px-3 py-2';

export function ProductForm({ product, onSubmit, onCancel }: Props) {
  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = String(data.get('name')).trim();
    if (!name) return;
    onSubmit({ name, price: Number(data.get('price')), stock: Number(data.get('stock')) });
    event.currentTarget.reset();
  };

  return (
    <form onSubmit={submit} className="grid gap-3 sm:grid-cols-3">
      <label>Nom<input name="name" required defaultValue={product?.name} className={field} /></label>
      <label>Prix (€)<input name="price" type="number" min="0" step="0.01" required defaultValue={product?.price} className={field} /></label>
      <label>Stock<input name="stock" type="number" min="0" step="1" required defaultValue={product?.stock} className={field} /></label>
      <div className="flex gap-2 sm:col-span-3">
        <button className="rounded-md bg-accent px-4 py-2 text-on-accent">{product ? 'Enregistrer' : 'Ajouter le produit'}</button>
        {product && <button type="button" onClick={onCancel} className="rounded-md border border-line px-4 py-2">Annuler</button>}
      </div>
    </form>
  );
}
