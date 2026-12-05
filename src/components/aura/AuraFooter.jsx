import React from 'react';
import { Link } from 'react-router-dom';
import { InstagramIcon } from '../SocialIcons';
import { PLAY_STORE_URL } from './DownloadAuraSection';

const CURRENT_YEAR = new Date().getFullYear();

export default function AuraFooter() {
  return (
    <footer className="ar-footer">
      <div className="ar-container">
        <div className="ar-footer-top">
          <div>
            <Link to="/" className="ar-logo-link" aria-label="Aura Dating Home">
              <img
                src="/aura/aura-dating-logo-white.webp"
                alt="Aura Dating"
                style={{ height: '38px', width: 'auto', objectFit: 'contain' }}
              />
            </Link>
            <p className="ar-footer-tagline">
              An intentional dating app combining Vedic &amp; Western birth chart synastry with thoughtful conversation.
            </p>
            <div style={{ marginTop: '18px' }}>
              <a
                href="https://www.instagram.com/auradating.app/"
                target="_blank"
                rel="noopener noreferrer"
                className="ar-footer-link"
                aria-label="Instagram @auradating.app"
                style={{ display: 'inline-flex', alignItems: 'center', gap: '8px' }}
              >
                <InstagramIcon size={17} />
                <span>@auradating.app</span>
              </a>
            </div>
          </div>

          <div>
            <p className="ar-footer-heading">Explore</p>
            <ul className="ar-footer-links">
              <li>
                <Link to="/about" className="ar-footer-link">About Aura</Link>
              </li>
              <li>
                <a
                  href={PLAY_STORE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="ar-footer-link"
                >
                  Google Play Store
                </a>
              </li>
              <li>
                <a href="mailto:hello@auradating.co.in" className="ar-footer-link">hello@auradating.co.in</a>
              </li>
              <li>
                <a href="mailto:support@auradating.co.in" className="ar-footer-link">support@auradating.co.in</a>
              </li>
            </ul>
          </div>

          <div>
            <p className="ar-footer-heading">Legal</p>
            <ul className="ar-footer-links">
              <li>
                <Link to="/privacy" className="ar-footer-link">Privacy Policy</Link>
              </li>
              <li>
                <Link to="/terms" className="ar-footer-link">Terms &amp; Conditions</Link>
              </li>
              <li>
                <Link to="/refund-policy" className="ar-footer-link">Refund Policy</Link>
              </li>
              <li>
                <Link to="/child-policy" className="ar-footer-link">Child Safety Standards</Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="ar-footer-bottom">
          <p style={{ margin: 0 }}>© {CURRENT_YEAR} Aura Dating. All rights reserved.</p>
          <p style={{ margin: 0 }}>Made in India</p>
        </div>
      </div>
    </footer>
  );
}
