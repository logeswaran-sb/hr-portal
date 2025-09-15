// src/lib/theme.ts
export type Theme = 'light' | 'dark';
const KEY = 'hr.theme';

export function getTheme(): Theme {
  const saved = localStorage.getItem(KEY) as Theme | null;
  if (saved) return saved;
  return 'light';
}

export function setTheme(theme: Theme) {
  localStorage.setItem(KEY, theme);
  const root = document.documentElement;
  if (theme === 'dark') root.classList.add('dark');
  else root.classList.remove('dark');
}