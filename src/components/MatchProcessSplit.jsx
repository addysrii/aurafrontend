import React from 'react';

export default function MatchProcessSplit({ onSelectProcess }) {
  return (
    <section className="match-section" style={{ paddingTop: 10, paddingBottom: 60 }}>
      <div className="match-feature-duo-grid" style={{ marginBottom: 20 }}>
        {/* Card 1: Real Connections */}
        <div 
          className="match-feature-card" 
          style={{ flexDirection: 'column', alignItems: 'flex-start', padding: 32 }}
        >
          <div style={{ width: '100%', height: 260, borderRadius: 20, overflow: 'hidden', marginBottom: 20 }}>
            <img 
              src="/aura/real-2.webp" 
              alt="Couple walking in a sunlit park" 
              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
              loading="lazy"
            />
          </div>
          <span className="match-step-tag">Real Connections</span>
          <h3 className="match-feature-card-title" style={{ fontSize: 26 }}>
            Meet people who match your energy.
          </h3>
          <p className="match-feature-card-p">
            Your Aura is unique. Your personality is unique. Aura helps you discover people based not only on who they are, but also on how your cosmic energies align.
          </p>
          <button 
            type="button"
            className="match-btn-register"
            onClick={() => onSelectProcess && onSelectProcess('Real Connections')}
            style={{ marginTop: 8 }}
          >
            Find Your Match
          </button>
        </div>

        {/* Card 2: Dating with Intention */}
        <div 
          className="match-feature-card" 
          style={{ flexDirection: 'column', alignItems: 'flex-start', padding: 32 }}
        >
          <div style={{ width: '100%', height: 260, borderRadius: 20, overflow: 'hidden', marginBottom: 20 }}>
            <img 
              src="/aura/real-4.webp" 
              alt="Couple enjoying rooftop dinner" 
              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
              loading="lazy"
            />
          </div>
          <span className="match-step-tag">Dating with Intention</span>
          <h3 className="match-feature-card-title" style={{ fontSize: 26 }}>
            No more guessing games.
          </h3>
          <p className="match-feature-card-p">
            Skip the endless superficial swiping. Look at emotional resonance, astrological compatibility scores, and shared relationship expectations from day one.
          </p>
          <button 
            type="button"
            className="match-btn-register"
            onClick={() => onSelectProcess && onSelectProcess('Dating with Intention')}
            style={{ marginTop: 8 }}
          >
            Explore Synastry
          </button>
        </div>
      </div>
    </section>
  );
}
