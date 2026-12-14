import { THEMES, useTheme } from './themeContext';

export function ThemeSwitcher() {
  const { theme, setTheme } = useTheme();
  return (
    <div role="group" aria-label="Thème" className="flex gap-1 rounded-lg border border-line p-1">
      {THEMES.map(({ id, label }) => (
        <button key={id} onClick={() => setTheme(id)} aria-pressed={theme === id}
          className={`rounded-md px-3 py-1 text-sm ${theme === id ? 'bg-accent text-on-accent' : 'text-muted hover:text-text'}`}>
          {label}
        </button>
      ))}
    </div>
  );
}
