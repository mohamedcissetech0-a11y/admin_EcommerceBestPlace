import { Suspense } from 'react';
import { Link, Outlet } from 'react-router-dom';
import { useAppSelector } from '../app/store';

export function Layout() {
  const count = useAppSelector((s) => s.cart.reduce((n, l) => n + l.quantity, 0));
  return (
    <>
      <header className="flex justify-between bg-brand px-4 py-4 text-white sm:px-8">
        <Link to="/" className="text-2xl font-bold">BestPlace</Link>
        <nav className="flex gap-4 self-center">
          <Link to="/favoris">Favoris</Link>
          <Link to="/panier">Panier ({count})</Link>
        </nav>
      </header>
      <main className="mx-auto max-w-6xl p-4 sm:p-8">
        <Suspense fallback={<p role="status">Chargement…</p>}><Outlet /></Suspense>
      </main>
    </>
  );
}
