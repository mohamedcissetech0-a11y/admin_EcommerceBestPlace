import { createContext, useContext } from 'react';

export const THEMES = [
  { id: 'light', label: 'Clair' },
  { id: 'dark', label: 'Nuit' },
  { id: 'forest', label: 'Forêt' },
] as const;
export type Theme = (typeof THEMES)[number]['id'];

export const ThemeContext = createContext<{ theme: Theme; setTheme: (t: Theme) => void } | null>(null);

export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) throw new Error('useTheme doit être utilisé dans ThemeProvider');
  return context;
}
