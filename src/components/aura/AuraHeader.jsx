import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Menu, X, Sun, Moon } from 'lucide-react';
import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion';

export default function AuraHeader({ theme = 'light', onToggleTheme, onDownloadClick }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [overHero, setOverHero] = useState(() =>
    typeof window !== 'undefined' ? window.scrollY < Math.max(200, window.innerHeight - 120) : true
  );
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 260, damping: 32, restDelta: 0.001 });

  useEffect(() => {
    const onScroll = () => {
      const threshold = Math.max(200, window.innerHeight - 120);
      setOverHero(window.scrollY < threshold);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  const scrollTo = (id) => {
    setMenuOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  const navItems = [
    { id: 'discover', label: 'Inside the app' },
    { id: 'compatibility', label: 'Compatibility' },
    { id: 'how-it-works', label: 'How it works' },
  ];

  const logoSrc =
    theme === 'dark'
      ? '/aura/aura-dating-logo-white.webp'
      : '/aura/aura-dating-logo-dark.webp';

  return (
    <>
      <header className={`ar-nav ${overHero && !menuOpen ? 'is-over-hero' : ''}`}>
        <div className="ar-nav-inner">
          <a href="#top" className="ar-logo-link" aria-label="Aura Dating">
            <img
              src={logoSrc}
              alt="Aura Dating"
              className="ar-logo-img"
            />
          </a>

          <nav aria-label="Primary Navigation">
            <ul className="ar-nav-links">
              {navItems.map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    className="ar-nav-link"
                    onClick={(e) => {
                      e.preventDefault();
                      scrollTo(item.id);
                    }}
                  >
                    {item.label}
                  </a>
                </li>
              ))}
              <li>
                <Link to="/about" className="ar-nav-link">
                  About
                </Link>
              </li>
            </ul>
          </nav>

          <div className="ar-nav-actions ar-nav-actions-desktop">
            {onToggleTheme && (
              <button
                type="button"
                className="ar-theme-toggle"
                onClick={onToggleTheme}
                aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
                title={theme === 'dark' ? 'Light mode' : 'Dark mode'}
              >
                {theme === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
              </button>
            )}
            <button type="button" className="ar-nav-cta" onClick={onDownloadClick}>
              Join Waitlist
            </button>
          </div>

          <div className="ar-nav-mobile-right">
            {onToggleTheme && (
              <button
                type="button"
                className="ar-theme-toggle ar-theme-toggle-mobile"
                onClick={onToggleTheme}
                aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
              >
                {theme === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
              </button>
            )}
            <button
              type="button"
              className="ar-burger"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={menuOpen}
            >
              {menuOpen ? <X size={19} /> : <Menu size={19} />}
            </button>
          </div>
        </div>
        <motion.div className="ar-nav-progress" style={{ scaleX }} aria-hidden="true" />
      </header>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            className="ar-mobile-drawer"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
          >
            {navItems.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className="ar-mobile-link"
                onClick={(e) => {
                  e.preventDefault();
                  scrollTo(item.id);
                }}
              >
                {item.label}
              </a>
            ))}
            <Link
              to="/about"
              className="ar-mobile-link"
              onClick={() => setMenuOpen(false)}
            >
              About
            </Link>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginTop: '24px' }}>
              <button
                type="button"
                className="ar-btn ar-btn-dark"
                onClick={() => scrollTo('download')}
              >
                Join Waitlist
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
