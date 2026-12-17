import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import Icon from './Icon';
import { navLinks, personal } from '../data/profile';
import { useActiveSection } from '../hooks/useActiveSection';
import { asset, cx } from '../lib/utils';

const ids = navLinks.map((l) => l.id);

export default function Navbar({ theme, onToggleTheme }) {
  const active = useActiveSection(ids);
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open]);

  const ThemeButton = (
    <button
      type="button"
      onClick={onToggleTheme}
      className="icon-btn"
      aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
    >
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={theme}
          initial={{ rotate: -90, opacity: 0 }}
          animate={{ rotate: 0, opacity: 1 }}
          exit={{ rotate: 90, opacity: 0 }}
          transition={{ duration: 0.2 }}
        >
          <Icon name={theme === 'dark' ? 'sun' : 'moon'} />
        </motion.span>
      </AnimatePresence>
    </button>
  );

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-bg"
      >
        Skip to content
      </a>
      <nav
        aria-label="Primary"
        className={cx(
          'wrap mt-3 flex h-16 items-center justify-between rounded-full transition-all duration-300',
          scrolled && 'border border-line/10 bg-bg/75 shadow-lg shadow-black/5 backdrop-blur-xl sm:px-6'
        )}
      >
        <a href="#top" className="flex items-center gap-2.5 font-display text-lg font-bold" aria-label="Nikil V — back to top">
<span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-coral to-coral/80 text-black shadow-lg shadow-coral/30 transition-transform duration-300 group-hover:rotate-[-8deg]">
  <Icon name="code" className="h-5 w-5" />
</span>
          <span className="hidden sm:inline">{personal.name}</span>
        </a>

        <ul className="hidden items-center gap-1 xl:flex">
          {navLinks.map((l) => (
            <li key={l.id}>
              <a
                href={`#${l.id}`}
                aria-current={active === l.id ? 'true' : undefined}
                className={cx(
                  'glow relative rounded-full px-3 py-2 text-sm font-semibold transition-[color,box-shadow]',
                  active === l.id ? 'text-ink' : 'text-muted hover:text-ink'
                )}
              >
                {active === l.id && (
                  <motion.span
                    layoutId="nav-pill"
                    className="absolute inset-0 -z-10 rounded-full bg-line/[0.07]"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                  />
                )}
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <a href={asset(personal.resume)} download className="btn-ghost hidden !min-h-[44px] md:inline-flex">
            <Icon name="download" className="h-4 w-4" /> Resume
          </a>
          {ThemeButton}
          <button
            type="button"
            className="icon-btn xl:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Close menu' : 'Open menu'}
            onClick={() => setOpen((o) => !o)}
          >
            <Icon name={open ? 'x' : 'menu'} />
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.2 }}
            className="wrap mt-2 xl:hidden"
          >
            <ul className="card grid gap-1 p-3 sm:grid-cols-2">
              {navLinks.map((l) => (
                <li key={l.id}>
                  <a
                    href={`#${l.id}`}
                    onClick={() => setOpen(false)}
                    className={cx(
                      'glow flex min-h-[48px] items-center rounded-2xl px-4 text-base font-semibold',
                      active === l.id ? 'bg-coral/30 text-coral dark:bg-coral/10' : 'hover:bg-line/5'
                    )}
                  >
                    {l.label}
                  </a>
                </li>
              ))}
              <li className="sm:col-span-2">
                <a href={asset(personal.resume)} download className="btn-primary mt-1 w-full" onClick={() => setOpen(false)}>
                  <Icon name="download" className="h-4 w-4" /> Download Resume
                </a>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
