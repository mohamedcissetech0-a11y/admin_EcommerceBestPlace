import { describe, expect, it } from 'vitest';
import { computeTotals } from './pricing';

describe('computeTotals', () => {
  it('ne facture rien pour un panier vide', () => expect(computeTotals([]).total).toBe(0));
  it('ajoute la livraison sous le seuil', () => expect(computeTotals([{ price: 10, quantity: 2 }]).total).toBe(25.9));
  it('offre la livraison au seuil', () => expect(computeTotals([{ price: 40, quantity: 2 }]).shipping).toBe(0));
});
