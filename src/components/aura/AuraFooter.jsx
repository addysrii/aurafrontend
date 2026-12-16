import React from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { AppleLogo, GooglePlayLogo, PLAY_STORE_URL } from '../StoreBadges';

const CURRENT_YEAR = new Date().getFullYear();

const MENU_ITEMS = [
  { id: 'discover', label: 'Inside the app' },
  { id: 'compatibility', label: 'Compatibility' },
  { id: 'how-it-works', label: 'How it works' },
  { to: '/about', label: 'About' },
  { id: 'download', label: 'Download App' },
];

export default function AuraFooter() {
  const location = useLocation();
  const navigate = useNavigate();

  const handleSectionLink = (e, id) => {
    e.preventDefault();
    if (location.pathname !== '/') {
      navigate(`/#${id}`);
      return;
    }
    const target = document.getElementById(id) || (id === 'waitlist' ? document.getElementById('download') : null);
    target?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="ar-footer">
      <div className="ar-container">
        <div className="ar-footer-top">
          {/* 1 — Menu */}
          <div className="ar-footer-col">
            <div className="ar-footer-pill-head">
              <span className="ar-footer-num">1</span>
              <span className="ar-footer-label">Menu</span>
            </div>
            <ul className="ar-footer-links">
              {MENU_ITEMS.map((item) => (
                <li key={item.label}>
                  {item.to ? (
                    <Link to={item.to} className="ar-footer-link">
                      {item.label}
                    </Link>
                  ) : (
                    <a
                      href={`/#${item.id}`}
                      className="ar-footer-link"
                      onClick={(e) => handleSectionLink(e, item.id)}
                    >
                      {item.label}
                    </a>
                  )}
                </li>
              ))}
            </ul>
          </div>

          {/* 2 — Socials */}
          <div className="ar-footer-col">
            <div className="ar-footer-pill-head">
              <span className="ar-footer-num">2</span>
              <span className="ar-footer-label">Socials</span>
            </div>
            <ul className="ar-footer-links">
              <li>
                <a
                  href="https://www.instagram.com/auradating.app/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="ar-footer-link"
                >
                  Instagram
                </a>
              </li>
              <li>
                <a
                  href={PLAY_STORE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="ar-footer-link"
                  style={{ display: 'inline-flex', alignItems: 'center', gap: '7px' }}
                >
                  <GooglePlayLogo size={15} />
                  <span>Google Play (Live)</span>
                </a>
              </li>
              <li>
                <a
                  href="/#waitlist"
                  className="ar-footer-link"
                  onClick={(e) => handleSectionLink(e, 'waitlist')}
                  style={{ display: 'inline-flex', alignItems: 'center', gap: '7px', opacity: 0.78 }}
                >
                  <AppleLogo size={14} color="currentColor" />
                  <span>App Store (Coming Soon)</span>
                </a>
              </li>
            </ul>
          </div>

          {/* 3 — Contact */}
          <div className="ar-footer-col ar-footer-col-right">
            <div className="ar-footer-pill-head">
              <span className="ar-footer-num">3</span>
              <span className="ar-footer-label">Contact</span>
            </div>
            <ul className="ar-footer-links">
              <li>
                <a href="mailto:hello@auradating.co.in" className="ar-footer-link">
                  hello@auradating.co.in
                </a>
              </li>
              <li>
                <a href="mailto:support@auradating.co.in" className="ar-footer-link">
                  support@auradating.co.in
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Minimal Hairline Bottom Legal Bar */}
      <div className="ar-container">
        <div className="ar-footer-bottom">
          <p className="ar-footer-copy">©{CURRENT_YEAR} Aura Dating</p>
          <div className="ar-footer-legal">
            <Link to="/terms" className="ar-footer-legal-link">Terms</Link>
            <Link to="/privacy" className="ar-footer-legal-link">Privacy</Link>
            <Link to="/refund-policy" className="ar-footer-legal-link">Refund Policy</Link>
            <Link to="/child-policy" className="ar-footer-legal-link">Child Safety</Link>
            <span className="ar-footer-made">Made in India</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
