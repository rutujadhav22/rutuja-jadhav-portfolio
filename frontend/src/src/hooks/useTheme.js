import { useEffect, useState } from 'react';

const THEME_KEY = 'rutuja-portfolio-theme';

export default function useTheme() {
  const [theme, setTheme] = useState(() => {
    if (typeof window === 'undefined') {
      return 'dark';
    }

    return window.localStorage.getItem(THEME_KEY) || 'dark';
  });

  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle('dark', theme === 'dark');
    root.classList.toggle('light', theme === 'light');
    window.localStorage.setItem(THEME_KEY, theme);
  }, [theme]);

  return { theme, setTheme };
}
