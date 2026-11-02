import React, { useState } from 'react';
import { Menu, X, Sun, Moon } from 'lucide-react';

export default function DelmontNavbar({ onJoinClick, theme, toggleTheme }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNavClick = (id) => {
    setMobileMenuOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const isDark = theme === 'dark';

  return (
    <>
      <header className="delmont-header">
        <div className="delmont-header-container">
          <a href="#top" className="delmont-brand-link" aria-label="Aura Dating — Your Cosmic Dating Companion">
            <img 
              src={isDark ? "/aura/aura-dating-logo-white.webp" : "/aura/aura-dating-logo-dark.webp"} 
              alt="Aura Dating — Your Cosmic Dating Companion" 
              className="delmont-brand-logo"
            />
          </a>

          <nav className="delmont-nav-menu" aria-label="Primary Navigation">
            <a href="#about" onClick={(e) => { e.preventDefault(); handleNavClick('about'); }} className="delmont-nav-link">
              About
            </a>
            <a href="#how-it-works" onClick={(e) => { e.preventDefault(); handleNavClick('how-it-works'); }} className="delmont-nav-link">
              How It Works
            </a>
            <a href="#compatibility" onClick={(e) => { e.preventDefault(); handleNavClick('compatibility'); }} className="delmont-nav-link">
              Compatibility
            </a>
            <a href="#join" onClick={(e) => { e.preventDefault(); handleNavClick('join'); }} className="delmont-nav-link">
              Join Us
            </a>
          </nav>

          <div className="delmont-header-actions">
            {/* Theme Toggle (Dark / Light) */}
            <button
              type="button"
              className="delmont-theme-toggle"
              onClick={toggleTheme}
              aria-label={`Switch to ${isDark ? 'light' : 'dark'} mode`}
              title={`Switch to ${isDark ? 'light' : 'dark'} mode`}
            >
              {isDark ? <Sun size={20} /> : <Moon size={20} />}
            </button>

            <button 
              type="button" 
              className="delmont-btn delmont-btn-primary"
              style={{ padding: '10px 24px', fontSize: '0.84rem' }}
              onClick={onJoinClick}
            >
              Join the Waitlist
            </button>

            <button 
              type="button" 
              className="delmont-burger-btn"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X size={26} /> : <Menu size={26} />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer */}
      <div className={`delmont-mobile-drawer ${mobileMenuOpen ? 'is-open' : ''}`}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
          <span style={{ fontSize: '0.88rem', letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--delmont-cream-dim)' }}>
            Theme
          </span>
          <button
            type="button"
            className="delmont-theme-toggle"
            onClick={toggleTheme}
            aria-label="Toggle theme"
          >
            {isDark ? <Sun size={20} /> : <Moon size={20} />}
          </button>
        </div>

        <a href="#about" onClick={(e) => { e.preventDefault(); handleNavClick('about'); }} className="delmont-nav-link">
          About
        </a>
        <a href="#how-it-works" onClick={(e) => { e.preventDefault(); handleNavClick('how-it-works'); }} className="delmont-nav-link">
          How It Works
        </a>
        <a href="#compatibility" onClick={(e) => { e.preventDefault(); handleNavClick('compatibility'); }} className="delmont-nav-link">
          Compatibility
        </a>
        <a href="#join" onClick={(e) => { e.preventDefault(); handleNavClick('join'); }} className="delmont-nav-link">
          Join Us
        </a>
        <button 
          type="button" 
          className="delmont-btn delmont-btn-primary"
          onClick={() => { setMobileMenuOpen(false); onJoinClick(); }}
          style={{ width: '100%', marginTop: '12px' }}
        >
          Join Now
        </button>
      </div>
    </>
  );
}
