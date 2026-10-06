import React from 'react';
import { Link } from 'react-router-dom';

export default function Footer({ onJoin }) {
  return (
    <footer id="home-footer">
      {/* Cosmic Lovers & Celestial Alignment Visual */}
      <div className="footer-champagne">
        <img
          src="/assets/image%20copy.png"
          alt="Aura Zodiac Synastry"
          loading="lazy"
        />
      </div>

      <div className="footer-top">
        <div>
          <a href="#home-intro" className="footer-badge">
            <img
              src="/aura/aura-cosmic-logo.png"
              alt="Aura Dating Badge"
              style={{ width: '100%', borderRadius: 20 }}
            />
          </a>
          <h3>
            <em>Where astrology</em> meets attraction.
          </h3>
        </div>

        <div className="footer-links">
          <h4>About</h4>
          <Link to="/about">About Us</Link>
          <a href="#home-blog-salmon">How It Works</a>
          <button onClick={onJoin}>Join the Waitlist</button>
          <a href="#home-contact">Join Us</a>
        </div>

        <div className="footer-links">
          <h4>Legal</h4>
          <Link to="/privacy">Privacy Policy</Link>
          <Link to="/terms">Terms &amp; Conditions</Link>
          <Link to="/refund-policy">Refund Policy</Link>
          <Link to="/child-policy">Child Policy</Link>
        </div>

        <div className="footer-links">
          <h4>Contact</h4>
          <a href="mailto:hello@auradating.co.in">hello@auradating.co.in</a>
          <a href="mailto:support@auradating.co.in">support@auradating.co.in</a>
          <a href="https://www.instagram.com/auradating.co" target="_blank" rel="noreferrer">Instagram</a>
        </div>
      </div>

      <div className="footer-bottom">
        <p>
          Aura Dating<br />
          Astrology Dating App · Kundli Match &amp; Soulmate Finder<br />
          <a href="mailto:hello@auradating.co.in">HELLO@AURADATING.CO.IN</a>
        </p>
        <p>© 2026 Aura Dating. All rights reserved.</p>
      </div>
    </footer>
  );
}
