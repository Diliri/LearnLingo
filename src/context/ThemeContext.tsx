import { useEffect, useState, type ReactNode } from 'react';
import { ThemeContext, type ThemeName } from './useTheme';

const THEME_STORAGE_KEY = 'learnlingo_theme';

const getInitialTheme = (): ThemeName => {
  let saved: string | null = null;
  try { saved = localStorage.getItem(THEME_STORAGE_KEY); } catch { /* Use the default theme. */ }
  if (saved === 'peach-red' || saved === 'blue' || saved === 'yellow') {
    return saved;
  }
  return 'yellow';
};

export const ThemeProvider = ({ children }: { children: ReactNode }) => {
  const [theme, setTheme] = useState<ThemeName>(getInitialTheme);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    try { localStorage.setItem(THEME_STORAGE_KEY, theme); } catch { /* Theme remains active for this session. */ }
  }, [theme]);

  return (
    <ThemeContext.Provider value={{ theme, setTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};