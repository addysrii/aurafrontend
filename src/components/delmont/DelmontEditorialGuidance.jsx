import React from 'react';

export default function DelmontEditorialGuidance({ onJoinClick }) {
  return (
    <section className="delmont-section" style={{ background: 'var(--delmont-bg)' }}>
      <div className="delmont-container">
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
          gap: '40px',
          maxWidth: '1180px',
          margin: '0 auto'
        }}>
          {/* Card 1: More than a match */}
          <div className="delmont-apply-box" style={{ padding: '48px 40px', margin: 0 }}>
            <h2 className="delmont-title" style={{ fontSize: '2.2rem', marginBottom: '18px' }}>
              More than a <em>match</em>.
            </h2>
            <p className="delmont-text">
              A match is easy. A meaningful connection is different.
            </p>
            <p className="delmont-text">
              Aura is designed for people who want to go beyond surface-level dating and discover whether there could be something deeper between two people.
            </p>
            <div style={{
              marginTop: '32px',
              paddingTop: '20px',
              borderTop: '1px solid var(--delmont-border-subtle)',
              fontFamily: 'var(--delmont-font-serif)',
              fontSize: '1.25rem',
              color: 'var(--delmont-gold)',
              fontStyle: 'italic'
            }}>
              Less guessing. More understanding.
            </div>
          </div>

          {/* Card 2: Guided by the Stars */}
          <div className="delmont-apply-box" style={{ padding: '48px 40px', margin: 0 }}>
            <div className="delmont-hero-pill" style={{ marginBottom: '16px' }}>
              <span className="delmont-hero-pill-dot" />
              <span>Guided by the Stars</span>
            </div>
            <h2 className="delmont-title" style={{ fontSize: '2.2rem', marginBottom: '18px' }}>
              Let astrology guide your <em>dating journey</em>.
            </h2>
            <p className="delmont-text">
              You don't have to leave everything to chance. Aura combines the familiarity of modern dating with the ancient wisdom of astrology to give you another perspective when meeting someone new.
            </p>
            <p className="delmont-text">
              Whether you're looking for a serious relationship, meaningful companionship, or simply want to explore your compatibility with someone special, Aura gives you a new way to look at dating.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
