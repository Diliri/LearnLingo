import { useEffect, useState, type ReactNode } from 'react';
import { ThemeContext, type ThemeName } from './useTheme';

const THEME_STORAGE_KEY = 'learnlingo_theme';

const getInitialTheme = (): ThemeName => {
  const saved = localStorage.getItem(THEME_STORAGE_KEY);
  if (saved === 'peach-red' || saved === 'blue' || saved === 'yellow') {
    return saved;
  }
  return 'yellow';
};

export const ThemeProvider = ({ children }: { children: ReactNode }) => {
  const [theme, setTheme] = useState<ThemeName>(getInitialTheme);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem(THEME_STORAGE_KEY, theme);
  }, [theme]);

  return (
    <ThemeContext.Provider value={{ theme, setTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};