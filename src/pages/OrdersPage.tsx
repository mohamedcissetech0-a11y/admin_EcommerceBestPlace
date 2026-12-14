import { Card } from '@/components/ui/Card';
import { OrdersTable } from '@/features/dashboard/OrdersTable';

export function OrdersPage() {
  return <Card title="Toutes les commandes"><OrdersTable /></Card>;
}
