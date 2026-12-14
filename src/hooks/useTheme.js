import { useCallback, useEffect, useState } from 'react';

const read = () => (document.documentElement.classList.contains('dark') ? 'dark' : 'light');

/** Theme state synced with <html class="dark">; the choice is saved when the user toggles. */
export function useTheme() {
  const [theme, setTheme] = useState(read);

  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle('dark', theme === 'dark');
    root.style.colorScheme = theme;
  }, [theme]);

  const toggle = useCallback(() => {
    setTheme((t) => {
      const next = t === 'dark' ? 'light' : 'dark';
      try {
        localStorage.setItem('theme', next);
      } catch {
        /* storage unavailable — theme still switches for this visit */
      }
      return next;
    });
  }, []);

  return { theme, toggle };
}
