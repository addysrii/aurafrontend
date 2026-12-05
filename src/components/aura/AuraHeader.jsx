import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';

export default function AuraHeader({ onLoginClick, onDownloadClick }) {
  const [menuOpen, setMenuOpen] = useState(false);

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

  return (
    <>
      <header className="ar-nav">
        <div className="ar-nav-inner">
          <a href="#top" className="ar-logo-link" aria-label="Aura Dating">
            <img
              src="/aura/aura-dating-logo-dark.webp"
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
            <button type="button" className="ar-nav-login" onClick={onLoginClick}>
              Member Login
            </button>
            <button type="button" className="ar-nav-cta" onClick={onDownloadClick}>
              Get the App
            </button>
          </div>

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
                className="ar-btn ar-btn-outline"
                onClick={() => {
                  setMenuOpen(false);
                  onLoginClick();
                }}
              >
                Member Login
              </button>
              <button
                type="button"
                className="ar-btn ar-btn-dark"
                onClick={() => scrollTo('download')}
              >
                Get the App
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
