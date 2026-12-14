export const FREE_SHIPPING_FROM = 80;
export const SHIPPING_FEE = 5.9;

export const formatPrice = (value: number) =>
  new Intl.NumberFormat('fr-FR', { style: 'currency', currency: 'EUR' }).format(value);

export function computeTotals(lines: { price: number; quantity: number }[]) {
  // Calcul en centimes pour éviter les erreurs d'arrondi.
  const cents = lines.reduce((sum, l) => sum + Math.round(l.price * 100) * l.quantity, 0);
  const subtotal = cents / 100;
  const shipping = subtotal === 0 || subtotal >= FREE_SHIPPING_FROM ? 0 : SHIPPING_FEE;
  return { subtotal, shipping, total: (cents + Math.round(shipping * 100)) / 100 };
}
