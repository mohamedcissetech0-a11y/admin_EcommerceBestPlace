import { useState } from 'react';
import { Outlet } from 'react-router-dom';
import { ThemeSwitcher } from '@/features/theme/ThemeSwitcher';
import { SideMenu } from './SideMenu';

export function AppLayout() {
  const [open, setOpen] = useState(false);
  return (
    <div className="min-h-screen lg:pl-60">
      <SideMenu open={open} onClose={() => setOpen(false)} />
      <header className="sticky top-0 flex items-center justify-between gap-3 border-b border-line bg-surface px-4 py-3">
        <button className="rounded-md border border-line px-3 py-1 lg:invisible" onClick={() => setOpen(true)} aria-expanded={open}>
          Menu
        </button>
        <ThemeSwitcher />
      </header>
      <main className="mx-auto max-w-6xl p-4 sm:p-8"><Outlet /></main>
    </div>
  );
}
