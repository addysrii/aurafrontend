import React from 'react';
import { Sparkles, Check, HeartHandshake, Compass } from 'lucide-react';

export default function DelmontEditorialGuidance({ onJoinClick }) {
  return (
    <section className="delmont-section" style={{ background: 'var(--delmont-bg)', padding: '100px 0' }}>
      <div className="delmont-container">
        <div className="delmont-editorial-split-wrap">
          {/* Left Feature Card: Alignment Matrix */}
          <div className="delmont-editorial-card is-primary">
            <div className="delmont-editorial-card-grid">
              <div className="delmont-editorial-card-copy">
                <div className="delmont-hero-pill" style={{ marginBottom: '16px' }}>
                  <span className="delmont-hero-pill-dot" />
                  <span>Celestial Sextant · Alignment Matrix</span>
                </div>

                <h2 className="delmont-title" style={{ fontSize: 'clamp(1.85rem, 3.2vw, 2.5rem)', marginBottom: '18px' }}>
                  Curate who enters your <em>orbit</em>.
                </h2>

                <div className="delmont-text" style={{ fontSize: '0.98rem', lineHeight: 1.65 }}>
                  <p>
                    A match is only the beginning. Aura's Alignment Matrix lets you filter by what truly matters — earthly radius, age preference, and shared soul vibrations like astrology, travel, music, and fitness.
                  </p>
                  <p>
                    Switch seamlessly between your Earthly Realm and Cosmic Blueprint to discover people who truly harmonize with your lifestyle.
                  </p>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginTop: '20px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.82rem', color: 'var(--delmont-cream-muted)' }}>
                    <Check size={15} style={{ color: 'var(--delmont-gold)', flexShrink: 0 }} />
                    <span>Earthly Realm &amp; Cosmic Blueprint</span>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.82rem', color: 'var(--delmont-cream-muted)' }}>
                    <Check size={15} style={{ color: 'var(--delmont-gold)', flexShrink: 0 }} />
                    <span>Soul vibrations &amp; lifestyle alignment</span>
                  </div>
                </div>

                <div className="delmont-editorial-pullquote">
                  “Less guessing. More understanding.”
                </div>
              </div>

              {/* Phone Mockup */}
              <div className="delmont-editorial-phone-wrap">
                <div className="delmont-editorial-phone-glow" />
                <div className="delmont-editorial-phone-mockup">
                  <img 
                    src="/aura/app_screens/real_alignment_matrix.webp" 
                    alt="Aura Celestial Sextant and Alignment Matrix filter screen" 
                    loading="lazy"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Right Feature Card: Meet Miss Hearts AI */}
          <div className="delmont-editorial-card is-secondary">
            <div className="delmont-editorial-card-grid">
              <div className="delmont-editorial-card-copy">
                <div className="delmont-hero-pill" style={{ marginBottom: '16px' }}>
                  <span className="delmont-hero-pill-dot" />
                  <span>24/7 AI Dating Helper · Miss Hearts</span>
                </div>

                <h2 className="delmont-title" style={{ fontSize: 'clamp(1.85rem, 3.2vw, 2.5rem)', marginBottom: '18px' }}>
                  Meet Miss Hearts, your <em>wing-guide</em>.
                </h2>

                <div className="delmont-text" style={{ fontSize: '0.98rem', lineHeight: 1.65 }}>
                  <p>
                    Never wonder what to say next. Meet Miss Hearts 💖 — your 24/7 AI companion built directly into Aura for clever opening lines, fun date ideas, and advice on how well you two match.
                  </p>
                  <p>
                    Whether you're looking for an effortless icebreaker or thoughtful guidance on your cosmic compatibility, Miss Hearts is always just a tap away.
                  </p>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginTop: '20px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.82rem', color: 'var(--delmont-cream-muted)' }}>
                    <Check size={15} style={{ color: 'var(--delmont-gold)', flexShrink: 0 }} />
                    <span>Clever opening lines &amp; fun date ideas</span>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.82rem', color: 'var(--delmont-cream-muted)' }}>
                    <Check size={15} style={{ color: 'var(--delmont-gold)', flexShrink: 0 }} />
                    <span>Real-time cosmic compatibility advice</span>
                  </div>
                </div>

                <div style={{ marginTop: '24px' }}>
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

              {/* Phone Mockup */}
              <div className="delmont-editorial-phone-wrap">
                <div className="delmont-editorial-phone-glow" />
                <div className="delmont-editorial-phone-mockup">
                  <img 
                    src="/aura/app_screens/real_miss_hearts_ai.webp" 
                    alt="Aura Meet Miss Hearts 24/7 AI dating helper screen" 
                    loading="lazy"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
