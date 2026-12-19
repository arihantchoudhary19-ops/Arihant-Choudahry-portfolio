import { useEffect, useState } from 'react';
import { Menu, Moon, Sun, X } from 'lucide-react';
import { NAV_LINKS, PROFILE } from '../data/portfolioData';

interface NavbarProps {
  theme: 'dark' | 'light';
  onToggleTheme: () => void;
}

export function Navbar({ theme, onToggleTheme }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('');
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 16);
      const scrollPos = window.scrollY + 140;

      let current = '';
      for (const link of NAV_LINKS) {
        const el = document.getElementById(link.id);
        if (el && el.offsetTop <= scrollPos) {
          current = link.id;
        }
      }
      setActiveSection(current);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [mobileOpen]);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 h-[72px] backdrop-blur-md transition-all duration-300 border-b ${
          scrolled
            ? 'border-[var(--border-strong)] shadow-sm'
            : 'border-[var(--border-subtle)]'
        }`}
        style={{ backgroundColor: 'var(--nav-bg)' }}
      >
        <div className="mx-auto flex h-full w-full max-w-[1160px] items-center justify-between gap-6 px-5">
          {/* Brand Zone */}
          <a
            href="#hero"
            className="flex items-center gap-2.5 font-display text-[1.12rem] font-bold tracking-tight whitespace-nowrap shrink-0"
            aria-label="Arihant Choudhary Home"
          >
            <span
              className="grid h-9 w-9 place-items-center rounded-[10px] text-[0.9rem] font-bold text-white"
              style={{
                background: 'var(--accent-gradient)',
                boxShadow: 'var(--shadow-glow)',
              }}
            >
              {PROFILE.initials}
            </span>
            <span className="text-[var(--text-primary)]">{PROFILE.name}</span>
          </a>

          {/* Primary Navigation */}
          <nav
            className="hidden items-center gap-6 lg:flex"
            aria-label="Primary Navigation"
          >
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.id}
                  href={`#${link.id}`}
                  className={`relative text-[0.9rem] font-medium whitespace-nowrap shrink-0 transition-colors duration-200 ${
                    isActive
                      ? 'text-[var(--accent-primary)]'
                      : 'text-[var(--text-secondary)] hover:text-[var(--accent-primary)]'
                  }`}
                >
                  {link.label}
                  {isActive && (
                    <span
                      className="absolute -bottom-1.5 left-0 right-0 h-[2px] rounded-full"
                      style={{ background: 'var(--accent-gradient)' }}
                    />
                  )}
                </a>
              );
            })}
          </nav>

          {/* Actions Zone */}
          <div className="flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
              title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
              className="grid h-10 w-10 place-items-center rounded-[10px] border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-primary)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--accent-primary)] hover:text-[var(--accent-primary)] cursor-pointer"
            >
              {theme === 'dark' ? (
                <Sun className="h-[18px] w-[18px]" />
              ) : (
                <Moon className="h-[18px] w-[18px]" />
              )}
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              className="grid h-10 w-10 place-items-center rounded-[10px] border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-primary)] transition-all duration-200 hover:border-[var(--accent-primary)] hover:text-[var(--accent-primary)] lg:hidden cursor-pointer"
            >
              {mobileOpen ? (
                <X className="h-[18px] w-[18px]" />
              ) : (
                <Menu className="h-[18px] w-[18px]" />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      <nav
        aria-label="Mobile Navigation"
        className={`fixed top-[72px] left-0 right-0 z-40 flex flex-col border-b border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-5 py-4 shadow-lg transition-all duration-300 lg:hidden ${
          mobileOpen
            ? 'translate-y-0 opacity-100 pointer-events-auto'
            : '-translate-y-6 opacity-0 pointer-events-none'
        }`}
      >
        {NAV_LINKS.map((link) => (
          <a
            key={link.id}
            href={`#${link.id}`}
            onClick={() => setMobileOpen(false)}
            className={`border-b border-[var(--border-subtle)] py-3 text-[0.98rem] font-medium last:border-b-0 transition-colors ${
              activeSection === link.id
                ? 'text-[var(--accent-primary)]'
                : 'text-[var(--text-secondary)] hover:text-[var(--accent-primary)]'
            }`}
          >
            {link.label}
          </a>
        ))}
      </nav>
    </>
  );
}
