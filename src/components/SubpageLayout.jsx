import React, { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { BOTANICALS } from '../constants/botanicals';

export default function SubpageLayout({
  title,
  eyebrow = 'Legal · Aura Dating',
  subtitle,
  badges = [],
  toc = [],
  children,
}) {
  const [activeSection, setActiveSection] = useState(toc[0]?.id || '');
  const location = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location.pathname]);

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
    <div className="subpage-wrapper">
      {/* Top Header Bar */}
      <header className="subpage-header">
        <div className="subpage-header-inner">
          <Link to="/" className="subpage-brand">
            <img src="/aura/aura-cosmic-logo.webp" alt="Aura Dating" decoding="async" />
          </Link>
          <Link to="/" className="subpage-back-btn">
            ← Back to home
          </Link>
        </div>
      </header>

      {/* Hero Banner */}
      <section className="subpage-hero">
        <div className="subpage-hero-glow" />
        <div className="flowers-box">
          <img
            id="subpage-flower-1"
            className="about-flowers left"
            alt=""
            src={BOTANICALS.branchLeft}
          />
          <img
            id="subpage-flower-2"
            className="about-flowers right"
            alt=""
            src={BOTANICALS.lilyFlower}
          />
        </div>
        <div className="subpage-hero-content">
          <nav className="subpage-breadcrumbs">
            <Link to="/">Home</Link>
            <span>/</span>
            <span className="current">{title}</span>
          </nav>
          <span className="subpage-eyebrow">{eyebrow}</span>
          <h1 className="subpage-title">{title}</h1>
          {subtitle && <p className="subpage-subtitle">{subtitle}</p>}
          {badges.length > 0 && (
            <div className="subpage-badges">
              {badges.map((b, i) => (
                <span key={i} className="subpage-badge">{b}</span>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Main Content Layout with Sticky Sidebar */}
      <div className="subpage-body-container">
        <div className="flowers-box">
          <img
            id="subpage-flower-3"
            className="about-flowers left"
            alt=""
            src={BOTANICALS.tulipStem}
          />
          <img
            id="subpage-flower-4"
            className="about-flowers right"
            alt=""
            src={BOTANICALS.promisePetals}
          />
        </div>
        <div className="subpage-grid">
          {/* Table of Contents Sidebar */}
          {toc.length > 0 && (
            <aside className="subpage-sidebar">
              <div className="subpage-toc-sticky">
                <span className="subpage-toc-heading">Contents</span>
                <ul className="subpage-toc-list">
                  {toc.map((item) => (
                    <li key={item.id}>
                      <a
                        href={`#${item.id}`}
                        className={activeSection === item.id ? 'active' : ''}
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

          {/* Main Article Body */}
          <main className="subpage-main-article">
            {children}
          </main>
        </div>
      </div>

      {/* Cohesive Subpage Footer */}
      <footer className="subpage-footer">
        <div className="subpage-footer-links">
          <Link to="/about">About Us</Link>
          <Link to="/privacy">Privacy Policy</Link>
          <Link to="/terms">Terms &amp; Conditions</Link>
          <Link to="/refund-policy">Refund Policy</Link>
          <Link to="/child-policy">Child Policy</Link>
        </div>
        <p className="subpage-copyright">
          © 2026 Aura Dating. All rights reserved. · Where astrology meets attraction.
        </p>
      </footer>
    </div>
  );
}
