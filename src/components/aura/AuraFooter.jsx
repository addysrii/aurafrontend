import React from 'react';
import { Link } from 'react-router-dom';

const CURRENT_YEAR = new Date().getFullYear();

export default function AuraFooter() {
  return (
    <footer className="ar-cm-footer">
      <div className="ar-container ar-cm-footer-top">
        {/* Column 1: Menu */}
        <div className="ar-cm-fcol">
          <div className="ar-cm-fbadge">
            <span className="ar-cm-fnum">1</span>
            <span className="ar-cm-flabel">Menu</span>
          </div>
          <ul className="ar-cm-flist">
            <li>
              <a href="/#discover" className="ar-cm-flink">Inside the app</a>
            </li>
            <li>
              <a href="/#compatibility" className="ar-cm-flink">Compatibility</a>
            </li>
            <li>
              <a href="/#how-it-works" className="ar-cm-flink">How it works</a>
            </li>
            <li>
              <Link to="/about" className="ar-cm-flink">About</Link>
            </li>
            <li>
              <a href="/#waitlist" className="ar-cm-flink">Join Waitlist</a>
            </li>
          </ul>
        </div>

        {/* Column 2: Socials */}
        <div className="ar-cm-fcol">
          <div className="ar-cm-fbadge">
            <span className="ar-cm-fnum">2</span>
            <span className="ar-cm-flabel">Socials</span>
          </div>
          <ul className="ar-cm-flist">
            <li>
              <a
                href="https://www.instagram.com/auradating.app/"
                target="_blank"
                rel="noopener noreferrer"
                className="ar-cm-flink"
              >
                Instagram
              </a>
            </li>
          </ul>
        </div>

        {/* Column 3: Contact */}
        <div className="ar-cm-fcol ar-cm-fcol-right">
          <div className="ar-cm-fbadge">
            <span className="ar-cm-fnum">3</span>
            <span className="ar-cm-flabel">Contact</span>
          </div>
          <ul className="ar-cm-flist">
            <li>
              <a href="mailto:hello@auradating.co.in" className="ar-cm-flink">
                hello@auradating.co.in
              </a>
            </li>
            <li>
              <a href="mailto:support@auradating.co.in" className="ar-cm-flink">
                support@auradating.co.in
              </a>
            </li>
          </ul>
        </div>
      </div>

      {/* Monumental Edge-to-Edge Wordmark Marquee */}
      <div className="ar-cm-fmarquee" aria-hidden="true">
        <div className="ar-cm-fmarquee-track">
          <span>AURA DATING</span>
          <span>AURA DATING</span>
          <span>AURA DATING</span>
          <span>AURA DATING</span>
        </div>
      </div>

      {/* Minimal Bottom Legal Strip */}
      <div className="ar-container ar-cm-fbottom">
        <p className="ar-cm-fcopy">©{CURRENT_YEAR} Aura Dating</p>
        <div className="ar-cm-flegal">
          <Link to="/terms" className="ar-cm-flegal-link">Terms</Link>
          <Link to="/privacy" className="ar-cm-flegal-link">Privacy</Link>
          <Link to="/refund-policy" className="ar-cm-flegal-link">Refund Policy</Link>
          <Link to="/child-policy" className="ar-cm-flegal-link">Child Safety</Link>
          <span className="ar-cm-flegal-meta">Made in India</span>
        </div>
      </div>
    </footer>
  );
}
