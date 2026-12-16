import { useState } from 'react';

const THEME_KEY = 'bt_admin_theme'; // also read by public/theme.js
type Theme = 'dark' | 'light';

// Light / dark switch. The theme is the data-theme attribute on <html>; colours are in styles.css.
export function ThemeToggle({ className = '' }: { className?: string }) {
  const [theme, setTheme] = useState<Theme>(() => (document.documentElement.dataset.theme === 'light' ? 'light' : 'dark'));
  const next: Theme = theme === 'dark' ? 'light' : 'dark';

  const toggle = () => {
    document.documentElement.dataset.theme = next;
    setTheme(next);
    try {
      localStorage.setItem(THEME_KEY, next);
    } catch {
      // Storage is blocked: the theme still changes, it just isn't remembered.
    }
  };

  return (
    <button type="button" className={`icon-btn theme-toggle ${className}`} onClick={toggle} title={`Switch to ${next} mode`} aria-label={`Switch to ${next} mode`}>
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        {theme === 'dark' ? (
          <>
            <circle cx="12" cy="12" r="4" />
            <path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
          </>
        ) : (
          <path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5z" />
        )}
      </svg>
    </button>
  );
}

// Shows the logo made for the current theme (the other one is hidden in styles.css).
export function Logo({ className = '' }: { className?: string }) {
  return (
    <>
      <img src="/logo-dark.svg" alt="BREAKTHROUGH" className={`logo-on-dark ${className}`} />
      <img src="/logo.svg" alt="BREAKTHROUGH" className={`logo-on-light ${className}`} />
    </>
  );
}
