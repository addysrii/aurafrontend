import React from 'react';

export default function DelmontNewEra() {
  return (
    <section className="delmont-section" style={{ background: 'var(--delmont-bg)', textAlign: 'center' }}>
      <div className="delmont-container">
        <div style={{ maxWidth: '780px', margin: '0 auto' }}>
          <div className="delmont-hero-pill" style={{ marginBottom: '20px' }}>
            <span className="delmont-hero-pill-dot" />
            <span>A New Era of Dating</span>
          </div>

          <h2 className="delmont-title" style={{ fontSize: 'clamp(2.5rem, 5vw, 3.8rem)', marginBottom: '24px' }}>
            Dating meets <em>astrology</em>.
          </h2>

          <p className="delmont-text" style={{ fontSize: '1.15rem', maxWidth: '620px', margin: '0 auto 36px' }}>
            Aura brings together technology, astrology, and human connection to create a dating experience that feels more personal and intentional.
          </p>

          <div style={{
            padding: '28px 24px',
            background: 'var(--delmont-item-hover)',
            border: '1px solid var(--delmont-border)',
            borderRadius: '16px',
            margin: '0 auto 40px',
            maxWidth: '680px'
          }}>
            <p style={{
              fontFamily: 'var(--delmont-font-serif)',
              fontSize: 'clamp(1.25rem, 2.5vw, 1.6rem)',
              color: 'var(--delmont-cream)',
              fontStyle: 'italic',
              margin: 0
            }}>
              “Swipe with curiosity. Connect with intention. Love with Aura.”
            </p>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '12px' }}>
            <img 
              src="/aura/aura-cosmic-logo.png" 
              alt="Aura Dating Cosmic Logo" 
              style={{ height: '56px', width: 'auto', borderRadius: '16px' }}
            />
            <p style={{ color: 'var(--delmont-cream-dim)', fontSize: '0.95rem', margin: 0 }}>
              Where compatibility meets the cosmos.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
