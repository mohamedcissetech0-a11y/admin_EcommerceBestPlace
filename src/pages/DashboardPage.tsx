import { Card } from '@/components/ui/Card';
import { dashboardRepository } from '@/features/dashboard/dashboardService';
import { OrdersTable } from '@/features/dashboard/OrdersTable';
import { useAsync } from '@/features/dashboard/useAsync';

export function DashboardPage() {
  const stats = useAsync(dashboardRepository.getStats);
  const sales = useAsync(dashboardRepository.getSales);
  const max = Math.max(1, ...(sales.data ?? []).map((s) => s.amount));

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold">Vue d’ensemble</h1>
      <div className="grid gap-4 sm:grid-cols-3">
        {stats.data?.map((s) => (
          <Card key={s.label} title={s.label}>
            <p className="text-3xl font-semibold">{s.value}</p>
            <p className="text-sm text-muted">{s.trend}</p>
          </Card>
        ))}
      </div>
      <Card title="Ventes sur 6 mois (milliers d’euros)">
        <div className="flex h-48 items-end gap-3">
          {sales.data?.map((s) => (
            <div key={s.month} className="flex h-full flex-1 flex-col items-center justify-end gap-1 text-sm">
              <span>{s.amount}</span>
              <div className="w-full rounded-t bg-accent" style={{ height: `${(s.amount / max) * 75}%` }} />
              <span className="text-muted">{s.month}</span>
            </div>
          ))}
        </div>
      </Card>
      <Card title="Dernières commandes"><OrdersTable /></Card>
    </div>
  );
}
