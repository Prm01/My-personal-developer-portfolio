import { useState, useEffect } from 'react';
import { Menu, X, Sun, Moon, Command } from 'lucide-react';
import { switchTheme } from '../lib/theme';

const navLinks = [
  { href: '#stack', label: 'Stack' },
  { href: '#projects', label: 'Projects' },
  { href: '#hackathons', label: 'Hackathons' },
  { href: '#experience', label: 'Experience' },
  { href: '#open-source', label: 'Open source' },
  { href: '#achievements', label: 'Achievements' },
  { href: '#contact', label: 'Contact' }
];

function getActiveSection() {
  if (typeof window === 'undefined') return '';
  const scrollY = window.scrollY + 180;
  for (let i = navLinks.length - 1; i >= 0; i--) {
    const el = document.getElementById(navLinks[i].href.slice(1));
    if (el && el.offsetTop <= scrollY) return navLinks[i].href;
  }
  return '';
}

export default function Navbar({ darkMode, setDarkMode }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeLink, setActiveLink] = useState('');
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 30);
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? Math.min(1, window.scrollY / max) : 0);
      setActiveLink(getActiveSection());
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-paper/90 dark:bg-paper-dark/90 backdrop-blur-xl border-b-2 border-ink dark:border-emerald-400/40'
          : 'bg-transparent border-b border-transparent'
      }`}
    >
      {/* Reading progress: a ruler that fills as you scroll */}
      <div className={`absolute inset-x-0 -bottom-[2px] h-[5px] transition-opacity ${scrolled ? 'opacity-100' : 'opacity-0'}`} aria-hidden="true">
        <div className="ruler-ticks absolute inset-0" />
        <div className="absolute inset-y-0 left-0 bg-marker" style={{ width: `${progress * 100}%` }} />
      </div>
      <nav className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 xl:px-0" aria-label="Main Navigation">
        <div className="flex items-center justify-between h-16 sm:h-20">
          {/* Logo */}
          <a
            href="#hero"
            className="flex items-center gap-2.5 font-display font-bold text-lg text-slate-900 dark:text-white group focus-visible:ring-2 focus-visible:ring-emerald-500 rounded-lg p-1"
          >
            <span className="display w-8 h-8 rounded-md flex items-center justify-center text-marker text-sm font-black group-hover:rotate-[-4deg] transition-transform bg-ink">
              PY
            </span>
            <span className="display font-extrabold whitespace-nowrap">
              Pramod Yadav
            </span>
          </a>

          {/* Desktop links */}
          <div className="hidden lg:flex items-center gap-0.5 xl:gap-1">
            {navLinks.map((link) => {
              const isActive = activeLink === link.href;
              return (
                <a
                  key={link.href}
                  href={link.href}
                  className={`relative whitespace-nowrap px-2.5 xl:px-3.5 py-2 text-sm font-medium rounded-lg transition-colors ${
                    isActive
                      ? 'text-emerald-700 dark:text-emerald-400 font-semibold'
                      : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                  }`}
                >
                  {link.label}
                  {isActive && (
                    <span className="absolute bottom-0 left-2 right-2 h-1 bg-marker" />
                  )}
                </a>
              );
            })}
          </div>

          {/* Right side controls */}
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => window.dispatchEvent(new Event('open-command-menu'))}
              className="hidden sm:inline-flex items-center gap-2 rounded-md border border-ink/20 bg-white/70 px-2.5 py-1.5 text-sm text-slate-600 hover:border-ink/50 dark:border-emerald-400/25 dark:bg-white/5 dark:text-slate-300"
              aria-label="Open the command menu"
            >
              <Command size={14} aria-hidden="true" />
              <span className="font-mono text-xs">K</span>
            </button>

            {/* Dark / Light toggle */}
            <button
              onClick={(e) => switchTheme(!darkMode, setDarkMode, e)}
              className="p-2 rounded-lg border border-slate-200 dark:border-slate-800 bg-white/70 dark:bg-slate-900/60 text-slate-700 dark:text-slate-300 hover:border-black/40 hover:text-emerald-700 dark:hover:text-emerald-400 transition-colors focus-visible:ring-2 focus-visible:ring-emerald-500"
              aria-label={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
              title={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
            >
              {darkMode ? (
                <Sun size={18} className="text-emerald-700" />
              ) : (
                <Moon size={18} className="text-slate-700" />
              )}
            </button>

            {/* Mobile menu trigger */}
            <button
              onClick={() => setOpen(!open)}
              className="lg:hidden p-2 rounded-lg border border-slate-200 dark:border-slate-800 bg-white/70 dark:bg-slate-900/60 text-slate-700 dark:text-slate-300 focus-visible:ring-2 focus-visible:ring-emerald-500"
              aria-label={open ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={open}
            >
              {open ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Drawer */}
      {open && (
          <div
            className="lg:hidden bg-white/95 dark:bg-black/95 backdrop-blur-2xl border-b border-slate-200 dark:border-slate-800 overflow-hidden"
          >
            <div className="px-4 py-4 space-y-1">
              {navLinks.map((link) => {
                const isActive = activeLink === link.href;
                return (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className={`block px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                      isActive
                        ? 'bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 font-semibold'
                        : 'text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800/60'
                    }`}
                  >
                    {link.label}
                  </a>
                );
              })}
            </div>
          </div>
      )}
    </header>
  );
}
