import type { ComponentType } from 'react';
import { DashboardPage } from '@/pages/DashboardPage';
import { OrdersPage } from '@/pages/OrdersPage';
import { SettingsPage } from '@/pages/SettingsPage';

export interface Route { path: string; label: string; page: ComponentType }

// Source unique : le menu et le routeur lisent cette liste.
export const routes: Route[] = [
  { path: '/', label: 'Vue d’ensemble', page: DashboardPage },
  { path: '/commandes', label: 'Commandes', page: OrdersPage },
  { path: '/reglages', label: 'Réglages', page: SettingsPage },
];
