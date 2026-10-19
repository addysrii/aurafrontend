import React from 'react';
import { Sparkles } from 'lucide-react';

export default function MatchRealConnections({ onJoin }) {
  return (
    <div className="match-connections-container" style={{ margin: '20px 0 40px' }}>
      {/* Real Connections with Photo Collage & Synastry Overlay */}
      <section id="energy" className="match-section" style={{ padding: '40px 0 20px' }}>
        <div className="match-why-grid" style={{ alignItems: 'center' }}>
          {/* Left Text Column - Concise & Impactful */}
          <div className="match-why-content">
            <div className="match-category-badge" style={{ marginBottom: 14 }}>
              <Sparkles size={14} color="var(--aura-gold)" />
              <span>REAL CONNECTIONS</span>
            </div>
            
            <h2 className="match-why-heading" style={{ fontSize: 'clamp(28px, 4vw, 44px)' }}>
              Meet people who <em>match your energy.</em>
            </h2>

            <div className="match-connections-text-stack" style={{ margin: '16px 0 24px', gap: 14 }}>
              <p className="match-connections-lead" style={{ fontSize: 16, lineHeight: 1.6 }}>
                Your Aura is unique. Discover people based not only on who they are, but how your energies and astrological traits naturally align.
              </p>
              
              <div className="match-connections-quote-box">
                <span className="match-quote-accent-bar" />
                <p className="match-connections-quote-text" style={{ fontSize: 16 }}>
                  Your next connection might be closer to the stars than you think.
                </p>
              </div>
            </div>

            <button
              type="button"
              className="match-btn-register"
              onClick={() => onJoin && onJoin('Real Connections')}
            >
              <Sparkles size={16} />
              Discover Your Match
            </button>
          </div>

          {/* Right Photo Collage with Synastry Overlay Badge */}
          <div className="match-connections-photo-stage">
            {/* Main Primary Photo: real-2 (Couple walking in park) */}
            <div className="match-connections-main-frame">
              <img 
                src="/aura/real-2.webp" 
                alt="Couple walking together in a sunlit park" 
                loading="lazy"
              />
            </div>

            {/* Inset Secondary Photo: real-4 (Candlelit rooftop dinner) */}
            <div className="match-connections-inset-frame">
              <img 
                src="/aura/real-4.webp" 
                alt="Couple sharing a candlelit rooftop dinner at sunset" 
                loading="lazy"
              />
            </div>

            {/* Astrological Match Synastry Chip */}
            <div className="match-connections-synastry-pill">
              <div className="match-synastry-score-circle">
                <span>94%</span>
              </div>
              <div className="match-synastry-pill-details">
                <strong className="match-synastry-pair">♌ Leo & ♐ Sagittarius</strong>
                <span className="match-synastry-harmonic">High Astrological Synergy</span>
              </div>
            </div>

            {/* Sparkle Floating Star */}
            <div className="match-floating-sparkle-badge" aria-hidden="true">
              <Sparkles size={18} color="var(--aura-gold)" />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
