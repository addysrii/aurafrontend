import React, { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Sun, Moon, ArrowLeft, ChevronRight } from 'lucide-react';
import DelmontFooter from './delmont/DelmontFooter';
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
      const urlParams = new URLSearchParams(window.location.search);
      const urlTheme = urlParams.get('theme');
      if (urlTheme === 'light' || urlTheme === 'dark') {
        return urlTheme;
      }
      const savedUserTheme = localStorage.getItem('aura_user_theme');
      if (savedUserTheme === 'light' || savedUserTheme === 'dark') {
        return savedUserTheme;
      }
      return 'light';
    }
    return 'light';
  });

  const [activeSection, setActiveSection] = useState(toc[0]?.id || '');
  const location = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location.pathname]);

  useEffect(() => {
    localStorage.setItem('aura_user_theme', theme);
    localStorage.setItem('aura_theme', theme);
    if (typeof document !== 'undefined') {
      document.documentElement.setAttribute('data-theme', theme);
      document.body.setAttribute('data-theme', theme);
    }
  }, [theme]);

  useEffect(() => {
    // Ensure parent scroll context allows sticky sidebar
    const prevHtmlOverflow = document.documentElement.style.overflowX;
    const prevBodyOverflow = document.body.style.overflowX;
    document.documentElement.style.overflowX = 'visible';
    document.body.style.overflowX = 'visible';
    return () => {
      document.documentElement.style.overflowX = prevHtmlOverflow;
      document.body.style.overflowX = prevBodyOverflow;
    };
  }, []);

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
      <header className="delmont-header">
        <div className="delmont-header-container">
          <Link to="/" className="delmont-brand-link" aria-label="Aura Dating Home">
            <img 
              src={theme === 'dark' ? '/aura/aura-dating-logo-white.webp' : '/aura/aura-dating-logo-dark.webp'} 
              alt="Aura Dating Logo" 
              className="delmont-brand-logo" 
            />
          </Link>

          <nav className="delmont-nav-menu">
            <Link to="/" className="delmont-nav-link">Home</Link>
            <Link to="/about" className="delmont-nav-link">About</Link>
            <Link to="/#compatibility" className="delmont-nav-link">Compatibility</Link>
            <Link to="/#how-it-works" className="delmont-nav-link">How it Works</Link>
          </nav>

          <div className="delmont-header-actions">
            <button
              type="button"
              className="delmont-theme-toggle"
              onClick={toggleTheme}
              aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
              title={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            >
              {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
            </button>

            <Link to="/" className="delmont-btn delmont-btn-outline" style={{ padding: '10px 20px', fontSize: '0.8rem' }}>
              <ArrowLeft size={14} /> Back to Home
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
      <DelmontFooter theme={theme} />
    </div>
  );
}
