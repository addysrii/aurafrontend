import React from 'react';
import { Sparkles, Check } from 'lucide-react';

export default function DelmontEditorialGuidance({ onJoinClick }) {
  return (
    <section className="delmont-section" style={{ background: 'var(--delmont-bg)', padding: '100px 0' }}>
      <div className="delmont-container">
        <div className="delmont-editorial-split-wrap">
          {/* Left Feature Card: Editorial Philosophy */}
          <div className="delmont-editorial-card is-primary">
            <div className="delmont-hero-pill" style={{ marginBottom: '16px' }}>
              <span className="delmont-hero-pill-dot" />
              <span>Dating with Intention</span>
            </div>

            <h2 className="delmont-title" style={{ fontSize: 'clamp(2rem, 3.8vw, 2.8rem)', marginBottom: '18px' }}>
              More than a <em>match</em>.
            </h2>

            <div className="delmont-text" style={{ fontSize: '1.05rem', lineHeight: 1.7 }}>
              <p>
                A match is easy to generate. A meaningful connection is entirely different.
              </p>
              <p>
                Aura is designed for people who want to step away from superficial, rapid-fire swiping and discover whether there is genuine resonance between two lives.
              </p>
            </div>

            <div className="delmont-editorial-pullquote">
              “Less guessing. More understanding.”
            </div>

            <div style={{ display: 'flex', gap: '16px', marginTop: '24px', flexWrap: 'wrap' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.82rem', color: 'var(--delmont-cream-muted)' }}>
                <Check size={15} style={{ color: 'var(--delmont-gold)' }} />
                <span>No swipe burnout</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.82rem', color: 'var(--delmont-cream-muted)' }}>
                <Check size={15} style={{ color: 'var(--delmont-gold)' }} />
                <span>Shared values & pace</span>
              </div>
            </div>
          </div>

          {/* Right Feature Card: Guided by the Stars */}
          <div className="delmont-editorial-card is-secondary">
            <div className="delmont-hero-pill" style={{ marginBottom: '16px' }}>
              <span className="delmont-hero-pill-dot" />
              <span>Cosmic Wisdom</span>
            </div>

            <h2 className="delmont-title" style={{ fontSize: 'clamp(2rem, 3.8vw, 2.8rem)', marginBottom: '18px' }}>
              Let astrology guide your <em>dating journey</em>.
            </h2>

            <div className="delmont-text" style={{ fontSize: '1.05rem', lineHeight: 1.7 }}>
              <p>
                You don't have to leave chemistry entirely to chance. Aura combines the warmth of modern connection with the quiet wisdom of Vedic astrology.
              </p>
              <p>
                Whether you're looking for a serious long-term partner or someone to share memorable Sunday mornings with, Aura gives you an honest lens into compatibility.
              </p>
            </div>

            <div style={{ marginTop: '28px' }}>
              <button
                type="button"
                className="delmont-btn delmont-btn-primary"
                onClick={onJoinClick}
              >
                <span>See Who You Connect With</span>
                <Sparkles size={16} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
