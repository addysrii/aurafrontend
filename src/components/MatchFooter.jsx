import React from 'react';
import { Link } from 'react-router-dom';
import { InstagramIcon } from './SocialIcons';

export default function MatchFooter() {
  return (
    <footer className="match-footer" id="contact" style={{ marginTop: 60 }}>
      <div className="match-footer-grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 40 }}>
        {/* Brand Column */}
        <div style={{ gridColumn: 'span 2' }}>
          <img 
            src="/aura/aura-cosmic-logo.png" 
            alt="Aura Dating" 
            style={{ height: 68, width: 'auto', borderRadius: 16, marginBottom: 16 }}
          />
          <p className="match-footer-brand-desc" style={{ maxWidth: 280, color: '#BAC0D4' }}>
            Where astrology meets attraction.
          </p>
        </div>

        {/* Column 2: Navigation */}
        <div>
          <h4 className="match-footer-col-title">Navigation</h4>
          <div className="match-footer-links-list">
            <Link to="/about" className="match-footer-link">About</Link>
            <a href="#how-it-works" className="match-footer-link">How It Works</a>
            <a href="#join" className="match-footer-link">Join Us</a>
            <a href="#waitlist" className="match-footer-link">Join the Waitlist</a>
          </div>
        </div>

        {/* Column 3: Legal */}
        <div>
          <h4 className="match-footer-col-title">Legal</h4>
          <div className="match-footer-links-list">
            <Link to="/privacy" className="match-footer-link">Privacy Policy</Link>
            <Link to="/terms" className="match-footer-link">Terms & Conditions</Link>
            <Link to="/refund-policy" className="match-footer-link">Refund Policy</Link>
            <Link to="/child-policy" className="match-footer-link">Child Policy</Link>
          </div>
        </div>

        {/* Column 4: Contact */}
        <div>
          <h4 className="match-footer-col-title">Contact</h4>
          <div className="match-footer-links-list">
            <a href="mailto:hello@auradating.co.in" className="match-footer-link" style={{ wordBreak: 'break-all' }}>
              Contact: hello@auradating.co.in
            </a>
            <a href="mailto:support@auradating.co.in" className="match-footer-link" style={{ wordBreak: 'break-all' }}>
              support@auradating.co.in
            </a>
            <a 
              href="https://www.instagram.com/auradating.app/" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="match-footer-link"
              style={{ display: 'inline-flex', alignItems: 'center', gap: 8, marginTop: 4 }}
            >
              <InstagramIcon size={16} /> Instagram
            </a>
          </div>
        </div>
      </div>

      {/* Bottom Divider & Centered Copyright */}
      <div className="match-footer-divider">
        <p className="match-footer-copyright">
          © 2026 Aura Dating. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
