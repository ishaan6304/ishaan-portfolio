import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion';
import { Menu, Moon, Search, Sun, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { NAV_ITEMS, PROFILE } from '../data/portfolioData';
import { EASE_EDITORIAL } from '../constants/motion';

interface HeaderProps {
  activeSection: string;
  theme: 'dark' | 'light';
  onToggleTheme: () => void;
  onOpenCommand: () => void;
}

export function Header({ activeSection, theme, onToggleTheme, onOpenCommand }: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 240,
    damping: 32,
    restDelta: 0.001,
  });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth > 860) setMobileOpen(false);
    };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  const currentNav = NAV_ITEMS.find((item) => item.id === activeSection);
  const chapterCaption = currentNav ? `${currentNav.index} · ${currentNav.label}` : '00 · Intro';

  const scrollToSection = (id: string) => {
    setMobileOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <>
      <motion.div className="progress-spine" style={{ scaleX: smoothProgress }} aria-hidden="true" />

      <header className={`site-header${scrolled ? ' scrolled' : ''}`}>
        <div className="header-inner">
          <a
            href="#top"
            className="brand-mark"
            id="nav-brand"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: 'smooth' });
              setMobileOpen(false);
            }}
          >
            <span className="brand-monogram">{PROFILE.monogram}</span>
            <span>{PROFILE.name}</span>
            <span className="brand-chapter">{chapterCaption}</span>
          </a>

          <nav className="nav-links" aria-label="Primary navigation">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  id={`nav-link-${item.id}`}
                  href={`#${item.id}`}
                  className={`nav-link${isActive ? ' active' : ''}`}
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSection(item.id);
                  }}
                >
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-pill"
                      className="nav-link-pill"
                      transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                    />
                  )}
                  {item.label}
                </a>
              );
            })}
          </nav>

          <div className="header-actions">
            <button
              type="button"
              id="btn-command-palette"
              className="cmd-trigger"
              onClick={onOpenCommand}
              aria-label="Open quick command palette"
            >
              <Search size={14} />
              <span className="cmd-text">Jump</span>
              <kbd className="kbd">⌘K</kbd>
            </button>

            <button
              type="button"
              id="btn-theme-toggle"
              className="icon-btn"
              onClick={onToggleTheme}
              aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
              title={`Switch to ${theme === 'dark' ? 'light archival' : 'dark obsidian'} theme`}
            >
              {theme === 'dark' ? <Sun size={15} /> : <Moon size={15} />}
            </button>

            <button
              type="button"
              id="btn-mobile-menu"
              className="icon-btn mobile-menu-btn"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? <X size={16} /> : <Menu size={16} />}
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              className="overlay-backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileOpen(false)}
              style={{ top: 'var(--nav-height)', zIndex: 92 }}
            />
            <motion.nav
              className="mobile-drawer"
              aria-label="Mobile navigation"
              initial={{ opacity: 0, y: -16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.28, ease: EASE_EDITORIAL }}
            >
              <div className="mobile-nav-list">
                {NAV_ITEMS.map((item) => (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    className="mobile-nav-link"
                    onClick={(e) => {
                      e.preventDefault();
                      scrollToSection(item.id);
                    }}
                  >
                    <span>{item.label}</span>
                    <span className="mobile-nav-index">{item.index}</span>
                  </a>
                ))}
              </div>
              <a
                href={PROFILE.resumeUrl}
                download="Mohammed_Ishaan_Resume.pdf"
                className="btn btn-primary"
                style={{ width: '100%' }}
              >
                Download Resume PDF
              </a>
            </motion.nav>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
