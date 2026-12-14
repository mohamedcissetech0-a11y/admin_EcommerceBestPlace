import type { Product } from '../../types';

const catalogue: Record<string, [string, number][]> = {
  'High-tech': [['Casque sans fil', 89], ['Enceinte nomade', 49], ['Montre connectée', 129], ['Clavier mécanique', 75], ['Webcam HD', 39]],
  Maison: [['Lampe de bureau', 35], ['Plaid en laine', 59], ['Vase en grès', 28], ['Horloge murale', 32], ['Set de coussins', 44]],
  Mode: [['Sac à dos urbain', 65], ['Veste en jean', 79], ['Écharpe douce', 25], ['Ceinture en cuir', 34], ['Baskets blanches', 85]],
  Sport: [['Tapis de yoga', 27], ['Gourde isotherme', 19], ['Haltères 5 kg', 42], ['Corde à sauter', 12], ['Sac de sport', 38]],
  Beauté: [['Crème hydratante', 18], ['Huile corporelle', 22], ['Brosse à cheveux', 14], ['Coffret parfum', 68], ['Sérum visage', 29]],
  Cuisine: [['Poêle antiadhésive', 33], ['Cafetière filtre', 55], ['Couteau de chef', 47], ['Blender', 62], ['Planche en chêne', 26]],
};

export const products: Product[] = Object.entries(catalogue).flatMap(([category, items], c) =>
  items.map(([name, price], i) => ({ id: `${c}-${i}`, name, category, price, stock: (c + i * 3) % 9 })),
);
