import React from 'react';
import { Sparkles } from 'lucide-react';

export default function DelmontAbout({ onJoinClick }) {
  return (
    <section className="delmont-section" id="about">
      <div className="delmont-split">
        {/* Left Column: Authentic Copy */}
        <div className="delmont-split-info">
          <div className="delmont-hero-pill" style={{ marginBottom: '16px' }}>
            <span className="delmont-hero-pill-dot" />
            <span>Why Aura</span>
          </div>

          <h2 className="delmont-title">
            Dating, but with a <em>deeper connection</em>.
          </h2>

          <div className="delmont-text">
            <p>
              Modern dating can feel overwhelming. Endless profiles, endless swipes, and very little clarity. Aura takes a different approach.
            </p>
            <p>
              By bringing astrology into the dating experience, Aura helps you understand potential compatibility on a deeper level. Discover how your personalities, energies, and astrological traits may complement each other before taking the next step.
            </p>
            <p style={{ color: 'var(--delmont-cream)', fontWeight: 500, marginTop: '20px' }}>
              Meet someone. Explore your connection. Let the stars add a little guidance.
            </p>
          </div>
        </div>

        {/* Right Column: Editorial Visual with Floating Badge */}
        <div className="delmont-petals-media" style={{ position: 'relative' }}>
          <img 
            src="/aura/real-1.webp" 
            alt="Couple laughing together over coffee on a first date" 
            loading="lazy"
            style={{ height: '520px', width: '100%', objectFit: 'cover' }}
          />
          <div style={{
            position: 'absolute',
            bottom: '24px',
            left: '24px',
            right: '24px',
            background: 'var(--delmont-header-bg)',
            backdropFilter: 'blur(16px)',
            WebkitBackdropFilter: 'blur(16px)',
            border: '1px solid var(--delmont-border)',
            borderRadius: '16px',
            padding: '18px 22px',
            boxShadow: '0 16px 40px rgba(0, 0, 0, 0.4)'
          }}>
            <p style={{ 
              fontFamily: 'var(--delmont-font-serif)', 
              fontSize: '1.25rem', 
              color: 'var(--delmont-gold)', 
              margin: '0 0 6px 0',
              fontWeight: 600,
              display: 'flex',
              alignItems: 'center',
              gap: '8px'
            }}>
              <Sparkles size={18} /> More than a match
            </p>
            <p style={{ margin: 0, fontSize: '0.88rem', color: 'var(--delmont-cream-muted)', lineHeight: 1.5 }}>
              Because the right connection is more than a coincidence.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
