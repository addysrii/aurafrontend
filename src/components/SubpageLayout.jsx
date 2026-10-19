import React, { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Sun, Moon, ArrowLeft, ArrowUpRight, ChevronRight } from 'lucide-react';
import '../styles/delmont-aura.css';

export default function SubpageLayout({
  title,
  eyebrow = 'Legal · Aura Dating',
  subtitle,
  badges = [],
  toc = [],
  children,
}) {
  const [theme, setTheme] = useState(() => {
    if (typeof window !== 'undefined') {
      return localStorage.getItem('aura_theme') || 'dark';
    }
    return 'dark';
  });

  const [activeSection, setActiveSection] = useState(toc[0]?.id || '');
  const location = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location.pathname]);

  useEffect(() => {
    localStorage.setItem('aura_theme', theme);
    if (typeof document !== 'undefined') {
      document.documentElement.setAttribute('data-theme', theme);
      document.body.setAttribute('data-theme', theme);
    }
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY + 180;
      for (let i = toc.length - 1; i >= 0; i--) {
        const el = document.getElementById(toc[i].id);
        if (el && scrollY >= el.offsetTop) {
          setActiveSection(toc[i].id);
          break;
        }
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, [toc]);

  return (
    <div className="delmont-aura-shell delmont-subpage-shell" data-theme={theme}>
      {/* 1. Header with dynamic logo, nav menu, theme toggle & back link */}
      <header className="delmont-header is-scrolled">
        <div className="delmont-nav-inner">
          <Link to="/" className="delmont-brand" aria-label="Aura Dating Home">
            <img 
              src={theme === 'dark' ? '/aura/aura-logo-white.png' : '/aura/aura-logo-transparent.webp'} 
              alt="Aura Dating Logo" 
              className="delmont-brand-logo" 
            />
          </Link>

          <nav className="delmont-nav-menu">
            <Link to="/" className="delmont-nav-link">Home</Link>
            <Link to="/about" className="delmont-nav-link">About</Link>
            <Link to="/#compatibility" className="delmont-nav-link">Compatibility</Link>
            <Link to="/#how-it-works" className="delmont-nav-link">How it Works</Link>
            <Link to="/#waitlist" className="delmont-nav-link">Join Waitlist</Link>
          </nav>

          <div className="delmont-header-actions" style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
            <button
              type="button"
              className="delmont-theme-btn"
              onClick={toggleTheme}
              aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
              title={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            >
              {theme === 'dark' ? <Sun size={17} /> : <Moon size={17} />}
            </button>

            <Link to="/" className="delmont-btn delmont-btn-outline" style={{ padding: '8px 18px', fontSize: '0.85rem' }}>
              <ArrowLeft size={15} /> Back to Home
            </Link>
          </div>
        </div>
      </header>

      {/* 2. Subpage Hero Banner */}
      <section className="delmont-subpage-hero">
        <div className="delmont-subpage-hero-inner">
          <nav className="delmont-subpage-breadcrumbs">
            <Link to="/">Home</Link>
            <ChevronRight size={13} />
            <span className="current">{title}</span>
          </nav>

          <div className="delmont-hero-pill" style={{ marginBottom: '16px' }}>
            <span className="delmont-hero-pill-dot" />
            <span>{eyebrow}</span>
          </div>

          <h1 className="delmont-subpage-title">{title}</h1>
          {subtitle && <p className="delmont-subpage-subtitle">{subtitle}</p>}

          {badges.length > 0 && (
            <div className="delmont-subpage-badges">
              {badges.map((b, i) => (
                <span key={i} className="delmont-subpage-badge">{b}</span>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* 3. Main Content Grid with Sticky Sidebar */}
      <div className="delmont-subpage-body">
        <div className="delmont-subpage-grid">
          {toc.length > 0 && (
            <aside className="delmont-subpage-sidebar">
              <div className="delmont-subpage-toc-card">
                <span className="delmont-subpage-toc-heading">Contents</span>
                <ul className="delmont-subpage-toc-list">
                  {toc.map((item) => (
                    <li key={item.id}>
                      <a
                        href={`#${item.id}`}
                        className={activeSection === item.id ? 'is-active' : ''}
                        onClick={(e) => {
                          e.preventDefault();
                          const target = document.getElementById(item.id);
                          if (target) {
                            const y = target.getBoundingClientRect().top + window.scrollY - 110;
                            window.scrollTo({ top: y, behavior: 'smooth' });
                          }
                        }}
                      >
                        {item.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </aside>
          )}

          <main className="delmont-subpage-article">
            {children}
          </main>
        </div>
      </div>

      {/* 4. Luxury Delmont Footer */}
      <footer className="delmont-footer">
        <div className="delmont-container">
          <div className="delmont-footer-top">
            <div className="delmont-footer-brand-col">
              <div className="delmont-brand">
                <img 
                  src={theme === 'dark' ? '/aura/aura-logo-white.png' : '/aura/aura-logo-transparent.webp'} 
                  alt="Aura Dating" 
                  className="delmont-brand-logo" 
                />
              </div>
              <p className="delmont-footer-tagline">
                India's first AI-astrology powered dating experience. Explore compatibility that goes beyond the surface.
              </p>
            </div>

            <div className="delmont-footer-links-grid">
              <div className="delmont-footer-col">
                <span className="delmont-footer-heading">Platform</span>
                <ul>
                  <li><Link to="/#about">About Aura</Link></li>
                  <li><Link to="/#how-it-works">How It Works</Link></li>
                  <li><Link to="/#compatibility">7 Dimensions</Link></li>
                  <li><Link to="/#waitlist">Join Waitlist</Link></li>
                </ul>
              </div>

              <div className="delmont-footer-col">
                <span className="delmont-footer-heading">Company</span>
                <ul>
                  <li><Link to="/about">Our Story</Link></li>
                  <li><a href="mailto:hello@auradating.co.in">hello@auradating.co.in</a></li>
                  <li><a href="https://instagram.com/auradating.co.in" target="_blank" rel="noopener noreferrer">Instagram <ArrowUpRight size={12} /></a></li>
                </ul>
              </div>

              <div className="delmont-footer-col">
                <span className="delmont-footer-heading">Legal</span>
                <ul>
                  <li><Link to="/privacy">Privacy Policy</Link></li>
                  <li><Link to="/terms">Terms of Service</Link></li>
                  <li><Link to="/refund-policy">Refund Policy</Link></li>
                  <li><Link to="/child-policy">Child Policy</Link></li>
                </ul>
              </div>
            </div>
          </div>

          <div className="delmont-footer-bottom">
            <p>© {new Date().getFullYear()} Aura Dating (auradating.co.in). All rights reserved.</p>
            <p className="delmont-footer-disclaimer">
              Where compatibility meets the cosmos.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
