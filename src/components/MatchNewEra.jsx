import React from 'react';
import { Sparkles } from 'lucide-react';

export default function MatchNewEra() {
  return (
    <section className="match-new-era-section" style={{ padding: '64px 28px', margin: '48px auto 36px' }}>
      {/* Subtle Starry Ambient Light */}
      <div className="match-new-era-glow" aria-hidden="true" />

      <div className="match-new-era-content" style={{ maxWidth: 660 }}>
        <div className="match-category-badge-dark" style={{ marginBottom: 16 }}>
          <Sparkles size={13} color="var(--aura-gold)" />
          <span>A NEW ERA OF DATING</span>
        </div>

        <h2 className="match-new-era-headline" style={{ marginBottom: 28, fontSize: 'clamp(30px, 4.5vw, 48px)' }}>
          Dating meets astrology.
        </h2>

        <div className="match-new-era-quote-banner" style={{ padding: '18px 0', marginBottom: 36 }}>
          <p className="match-new-era-quote-italic" style={{ fontSize: 'clamp(18px, 2.2vw, 22px)' }}>
            “Swipe with curiosity. Connect with intention. Love with Aura.”
          </p>
        </div>

        <div className="match-new-era-brand-lockup">
          <img 
            src="/aura/aura-cosmic-logo.png" 
            alt="Aura Dating Cosmic Logo" 
            className="match-new-era-logo-img"
            style={{ height: 48 }}
          />
          <div className="match-new-era-brand-info">
            <h3 className="match-new-era-brand-name" style={{ fontSize: 18 }}>Aura Dating</h3>
            <p className="match-new-era-brand-tagline">
              Where compatibility meets the cosmos.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
