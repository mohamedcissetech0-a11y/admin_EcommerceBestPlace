export interface Stat { label: string; value: string; trend: string }
export interface Order { id: string; client: string; total: number; status: 'Payée' | 'En attente' }
export interface Sale { month: string; amount: number }

// Pattern Repository : remplacez cette implémentation par vos appels API.
export interface DashboardRepository {
  getStats(): Promise<Stat[]>;
  getSales(): Promise<Sale[]>;
  getOrders(): Promise<Order[]>;
}

export const dashboardRepository: DashboardRepository = {
  getStats: async () => [
    { label: 'Chiffre d’affaires', value: '48 250 €', trend: '+12 % ce mois' },
    { label: 'Commandes', value: '384', trend: '+8 % ce mois' },
    { label: 'Nouveaux clients', value: '57', trend: '-3 % ce mois' },
  ],
  getSales: async () => [
    { month: 'Juil', amount: 31 }, { month: 'Août', amount: 27 }, { month: 'Sep', amount: 36 },
    { month: 'Oct', amount: 41 }, { month: 'Nov', amount: 43 }, { month: 'Déc', amount: 48 },
  ],
  getOrders: async () => [
    { id: 'C-1042', client: 'Lina Moreau', total: 240, status: 'Payée' },
    { id: 'C-1041', client: 'Hugo Martin', total: 89, status: 'En attente' },
    { id: 'C-1040', client: 'Sara Benali', total: 512, status: 'Payée' },
  ],
};
