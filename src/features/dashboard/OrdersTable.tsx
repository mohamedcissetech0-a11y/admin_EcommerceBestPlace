import { dashboardRepository } from './dashboardService';
import { useAsync } from './useAsync';

export function OrdersTable() {
  const { data, error, loading } = useAsync(dashboardRepository.getOrders);
  if (loading) return <p className="text-muted">Chargement…</p>;
  if (error) return <p role="alert">Commandes indisponibles. Rechargez la page.</p>;
  return (
    <div className="overflow-x-auto">
      <table className="w-full whitespace-nowrap text-left">
        <thead className="text-sm text-muted">
          <tr><th className="py-2">N°</th><th>Client</th><th>Total</th><th>Statut</th></tr>
        </thead>
        <tbody>
          {data?.map((o) => (
            <tr key={o.id} className="border-t border-line">
              <td className="py-3 pr-4">{o.id}</td><td className="pr-4">{o.client}</td>
              <td className="pr-4">{o.total} €</td><td>{o.status}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
