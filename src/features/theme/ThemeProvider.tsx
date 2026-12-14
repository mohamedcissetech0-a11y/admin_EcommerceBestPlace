import { useEffect, useState, type ReactNode } from 'react';
import { THEMES, ThemeContext, type Theme } from './themeContext';

const KEY = 'theme';

function initialTheme(): Theme {
  const saved = localStorage.getItem(KEY);
  const match = THEMES.find((t) => t.id === saved);
  if (match) return match.id;
  return matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useState<Theme>(initialTheme);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem(KEY, theme);
  }, [theme]);

  return <ThemeContext.Provider value={{ theme, setTheme }}>{children}</ThemeContext.Provider>;
}
