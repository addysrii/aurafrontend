import React from 'react';
import { Sparkles, Star } from 'lucide-react';

export default function MatchMoreThanMatch({ onJoin }) {
  return (
    <div className="match-editorial-container" style={{ margin: '10px 0 40px' }}>
      <section className="match-editorial-spread-card" style={{ padding: '48px 28px', maxWidth: 820, margin: '0 auto' }}>
        <div className="match-editorial-inner">
          <div className="match-category-badge" style={{ margin: '0 auto 14px' }}>
            <Sparkles size={13} color="var(--aura-gold)" />
            <span>GUIDED BY THE STARS</span>
          </div>

          <h2 className="match-editorial-headline" style={{ marginBottom: 16 }}>
            More than a match.
          </h2>

          <p className="match-editorial-lead" style={{ fontSize: 'clamp(17px, 2vw, 20px)', marginBottom: 20 }}>
            A match is easy. <em>A meaningful connection is different.</em>
          </p>

          <p className="match-editorial-body" style={{ maxWidth: 580, margin: '0 auto 28px', lineHeight: 1.6 }}>
            Aura is designed for people who want to go beyond surface-level dating. Combine modern dating with astrology for deeper clarity from day one.
          </p>

          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 16, flexWrap: 'wrap' }}>
            <div className="match-editorial-highlight-pill" style={{ padding: '8px 20px', fontSize: 14 }}>
              <Star size={15} fill="var(--aura-gold)" color="var(--aura-gold)" />
              <span>Less guessing. More understanding.</span>
            </div>

            <button
              type="button"
              className="match-btn-register"
              onClick={() => onJoin && onJoin('More Than Match')}
              style={{ fontSize: 13, padding: '9px 22px' }}
            >
              Explore Your Stars →
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
