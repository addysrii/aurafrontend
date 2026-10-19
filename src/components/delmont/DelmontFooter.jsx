import React from 'react';
import { Link } from 'react-router-dom';
import { InstagramIcon, TwitterIcon, FacebookIcon } from '../SocialIcons';

export default function DelmontFooter({ theme }) {
  const currentYear = new Date().getFullYear();
  const isDark = theme === 'dark';

  return (
    <footer className="delmont-footer">
      <div className="delmont-container">
        <div className="delmont-footer-grid">
          {/* Brand */}
          <div style={{ display: 'flex', alignItems: 'center' }}>
            <img 
              src={isDark ? "/aura/aura-logo-white.png" : "/aura/aura-logo-transparent.webp"} 
              alt="Aura Dating" 
              style={{ height: '42px', width: 'auto', objectFit: 'contain' }}
            />
          </div>

          {/* Navigation Links */}
          <ul className="delmont-footer-links">
            <li>
              <Link to="/about" className="delmont-footer-link">About</Link>
            </li>
            <li>
              <Link to="/privacy" className="delmont-footer-link">Privacy</Link>
            </li>
            <li>
              <Link to="/terms" className="delmont-footer-link">Terms</Link>
            </li>
            <li>
              <Link to="/refund-policy" className="delmont-footer-link">Refund Policy</Link>
            </li>
            <li>
              <Link to="/child-policy" className="delmont-footer-link">Safety & Child Policy</Link>
            </li>
          </ul>

          {/* Social Icons */}
          <div style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
            <a 
              href="https://www.instagram.com/auradating.co" 
              target="_blank" 
              rel="noreferrer" 
              className="delmont-footer-link" 
              aria-label="Instagram"
            >
              <InstagramIcon size={20} />
            </a>
            <a 
              href="mailto:hello@auradating.co.in" 
              className="delmont-footer-link" 
              aria-label="Email"
            >
              hello@auradating.co.in
            </a>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="delmont-footer-bottom">
          <p>© {currentYear} Aura Dating. All rights reserved. Where compatibility meets the cosmos.</p>
          <p>Dating with intention & astrological synastry.</p>
        </div>
      </div>
    </footer>
  );
}
