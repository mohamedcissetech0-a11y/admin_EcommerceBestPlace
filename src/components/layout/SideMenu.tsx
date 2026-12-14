import { NavLink } from 'react-router-dom';
import { routes } from '@/config/navigation';

export function SideMenu({ open, onClose }: { open: boolean; onClose: () => void }) {
  return (
    <>
      {open && <button aria-label="Fermer le menu" onClick={onClose} className="fixed inset-0 z-10 bg-black/50 lg:hidden" />}
      <aside className={`fixed inset-y-0 left-0 z-20 w-60 border-r border-line bg-surface p-4 transition-transform lg:visible lg:translate-x-0 ${open ? 'translate-x-0' : 'invisible -translate-x-full'}`}>
        <p className="mb-6 px-3 text-xl font-bold">Dashboard Pro</p>
        <nav className="space-y-1">
          {routes.map(({ path, label }) => (
            <NavLink key={path} to={path} end onClick={onClose}
              className={({ isActive }) => `block rounded-lg px-3 py-2 ${isActive ? 'bg-accent text-on-accent' : 'text-muted hover:bg-bg'}`}>
              {label}
            </NavLink>
          ))}
        </nav>
      </aside>
    </>
  );
}
