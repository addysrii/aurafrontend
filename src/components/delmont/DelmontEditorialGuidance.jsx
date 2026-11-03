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
                A match is only the beginning. Aura looks at the subtle layers — how you communicate, how your personalities balance, and whether your life visions naturally harmonize.
              </p>
              <p>
                We bring depth back to dating by looking past superficial filters, helping you focus on the people you truly resonate with.
              </p>
            </div>

            <div className="delmont-editorial-pullquote">
              “Less guessing. More understanding.”
            </div>

            <div style={{ display: 'flex', gap: '16px', marginTop: '24px', flexWrap: 'wrap' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.82rem', color: 'var(--delmont-cream-muted)' }}>
                <Check size={15} style={{ color: 'var(--delmont-gold)' }} />
                <span>Personality & communication resonance</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.82rem', color: 'var(--delmont-cream-muted)' }}>
                <Check size={15} style={{ color: 'var(--delmont-gold)' }} />
                <span>Values-first compatibility</span>
              </div>
            </div>
          </div>

          {/* Right Feature Card: Guided by the Stars */}
          <div className="delmont-editorial-card is-secondary">
            <div className="delmont-hero-pill" style={{ marginBottom: '16px' }}>
              <span className="delmont-hero-pill-dot" />
              <span>Guided by the Stars</span>
            </div>

            <h2 className="delmont-title" style={{ fontSize: 'clamp(2rem, 3.8vw, 2.8rem)', marginBottom: '18px' }}>
              Let astrology guide your <em>dating journey</em>.
            </h2>

            <div className="delmont-text" style={{ fontSize: '1.05rem', lineHeight: 1.7 }}>
              <p>
                You don't have to leave everything to chance. Aura combines the familiarity of modern dating with the ancient wisdom of astrology to give you another perspective when meeting someone new.
              </p>
              <p>
                Whether you're looking for a serious relationship, meaningful companionship, or simply want to explore your compatibility with someone special, Aura gives you a new way to look at dating.
              </p>
            </div>

            <div style={{ marginTop: '28px' }}>
              <button
                type="button"
                className="delmont-btn delmont-btn-primary"
                onClick={onJoinClick}
              >
                <span>Join the Waitlist</span>
                <Sparkles size={16} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
