import React from 'react';

export default function Navbar({ onJoin }) {
  return (
    <header className="header">
      <div className="header-top">
        <button className="cart-btn" onClick={onJoin}>
          Join the Waitlist
        </button>
      </div>

      <div className="header-bottom">
        <a href="#home-intro" className="header-brand" aria-label="Aura Dating">
          <img src="/aura/aura-logo-transparent.webp" alt="Aura Cosmic Dating" decoding="async" fetchpriority="high" />
        </a>

        <nav className="header-nav">
          <a className="nav-link" href="#home-about">About</a>
          <a className="nav-link" href="#home-blog-salmon">How It Works</a>
          <a className="nav-link" href="#home-compatibility">Compatibility</a>
          <a className="nav-link" href="#home-contact">Join Us</a>
          <button className="nav-cta" onClick={onJoin}>
            Join Now
          </button>
        </nav>
      </div>
    </header>
  );
}
