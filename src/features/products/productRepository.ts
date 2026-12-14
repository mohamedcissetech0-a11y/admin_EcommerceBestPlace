export interface Product { id: string; name: string; price: number; stock: number }
export type ProductInput = Omit<Product, 'id'>;

export interface ProductRepository {
  list(): Product[];
  save(products: Product[]): void;
}

const KEY = 'products';

// Stockage local en attendant l'API.
export const productRepository: ProductRepository = {
  list() {
    try {
      return JSON.parse(localStorage.getItem(KEY) ?? '[]') as Product[];
    } catch {
      return [];
    }
  },
  save: (products) => localStorage.setItem(KEY, JSON.stringify(products)),
};
