import React, { useState } from 'react';
import { Sparkles, Compass, ShieldCheck, ArrowRight, Heart } from 'lucide-react';

const DIMENSIONS = [
  {
    id: 'synastry',
    title: 'Planetary Synastry',
    pill: '94% Harmony',
    icon: <Compass size={18} strokeWidth={2.2} />,
    desc: 'Aspects mapped across Sun, Moon & Venus — not random swipes.',
    matchScore: 94,
    aspectName: 'Sun △ Moon · 8.2° (Trine)',
    energyType: 'Harmonious Flow · Earth + Water',
    user1: 'Maya (Taurus ♉)',
    user2: 'Julian (Virgo ♍)',
    quote: 'Effortless emotional comfort & shared life rhythm.',
  },
  {
    id: 'chemistry',
    title: 'Communication & Wit',
    pill: '98% Mind Sync',
    icon: <Sparkles size={18} strokeWidth={2.2} />,
    desc: 'Mercury & Ascendant insights ensure conversations never run dry.',
    matchScore: 98,
    aspectName: 'Mercury ☌ Venus · 1.4° (Conjunction)',
    energyType: 'Electric Rapport · Shared Wit',
    user1: 'Maya (Taurus ♉)',
    user2: 'Julian (Virgo ♍)',
    quote: 'Conversations flow seamlessly from first glance.',
  },
  {
    id: 'intentional',
    title: 'Intentional Dating',
    pill: '100% Curated',
    icon: <ShieldCheck size={18} strokeWidth={2.2} />,
    desc: 'Astrologically verified natal charts for real relationship seekers.',
    matchScore: 92,
    aspectName: 'Saturn △ Ascendant · 3.5° (Trine)',
    energyType: 'Long-Term Stability & Loyalty',
    user1: 'Maya (Taurus ♉)',
    user2: 'Julian (Virgo ♍)',
    quote: 'Mutual clarity and aligned timing from day one.',
  },
];

export default function MatchAboutSection({ onJoin }) {
  const [activeIdx, setActiveIdx] = useState(0);
  const activeDim = DIMENSIONS[activeIdx];

  return (
    <section id="about" className="match-section match-about-section">
      <div className="match-why-grid" style={{ alignItems: 'center' }}>
        
        {/* Left Column: Why Aura Editorial & Interactive Dimension Pillars */}
        <div className="match-why-content">
          <div className="match-category-badge" style={{ marginBottom: 14 }}>
            <Sparkles size={13} color="var(--aura-gold)" />
            <span>WHY AURA · BEYOND SURFACE DATING</span>
          </div>

          <h2 className="match-why-heading" style={{ marginTop: 0, marginBottom: 16 }}>
            Dating, But With a <span className="match-why-accent">Deeper Connection</span>
          </h2>

          <p className="match-about-desc" style={{ marginBottom: 24 }}>
            Modern dating can feel overwhelming. By bringing astrology into the experience, Aura helps you understand compatibility on a deeper level before taking the next step.
          </p>

          {/* Interactive Feature Cards (Graphic-based & Clickable) */}
          <div className="match-about-dimensions-list" style={{ display: 'flex', flexDirection: 'column', gap: 12, marginBottom: 24 }}>
            {DIMENSIONS.map((item, idx) => {
              const isSelected = activeIdx === idx;
              return (
                <div
                  key={item.id}
                  className={`match-about-dim-card ${isSelected ? 'active' : ''}`}
                  onClick={() => setActiveIdx(idx)}
                  onMouseEnter={() => setActiveIdx(idx)}
                  role="button"
                  tabIndex={0}
                  aria-pressed={isSelected}
                >
                  <div className="match-about-dim-icon">
                    {item.icon}
                  </div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8, marginBottom: 2 }}>
                      <span className="match-about-dim-title">{item.title}</span>
                      <span className="match-about-dim-badge">{item.pill}</span>
                    </div>
                    <p className="match-about-dim-desc">{item.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            <p className="match-about-quote">
              Meet someone. Explore your connection. Let the stars add guidance.
            </p>

            <div style={{ display: 'flex', alignItems: 'center', gap: 16, flexWrap: 'wrap' }}>
              <button
                type="button"
                className="match-about-cta"
                onClick={() => onJoin && onJoin('Why Aura Waitlist')}
              >
                <Sparkles size={16} />
                <span>Explore With Aura</span>
                <ArrowRight size={15} />
              </button>

              <span style={{ fontSize: 13, color: 'var(--aura-text-muted)', display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                <ShieldCheck size={15} color="#8C6228" />
                Verified natal astrology calculations
              </span>
            </div>
          </div>
        </div>

        {/* Right Column: Visual Stage with Photo Arch + Live Synastry HUD */}
        <div className="match-about-visual-stage">
          {/* Main Photo Frame with Arch and Luxury Border */}
          <div className="match-about-main-frame">
            <img 
              src="/aura/real-1.webp" 
              alt="Couple laughing together on a first date"
              className="match-about-main-img"
              loading="lazy"
            />
            {/* Subtle Gradient Vignette at bottom for HUD contrast */}
            <div className="match-about-frame-vignette" />

            {/* Top Right Floating Chip: Astrologically Verified */}
            <div className="match-about-top-chip">
              <span className="match-chip-dot" />
              <span>Astrologically Verified</span>
            </div>
          </div>

          {/* Interactive Live Synastry HUD Card */}
          <div className="match-about-synastry-hud">
            <div className="match-hud-header">
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <span className="match-hud-avatar maya">M</span>
                <span style={{ fontSize: 13, fontWeight: 700, color: 'var(--aura-gold)' }}>+</span>
                <span className="match-hud-avatar julian">J</span>
                <span style={{ fontSize: 13, fontWeight: 700, color: '#FFFFFF', marginLeft: 4 }}>
                  {activeDim.user1.split(' ')[0]} &amp; {activeDim.user2.split(' ')[0]}
                </span>
              </div>
              
              {/* Live Match Score Gauge */}
              <div className="match-hud-score-pill">
                <Heart size={13} fill="var(--aura-gold)" color="var(--aura-gold)" />
                <span>{activeDim.matchScore}% Match</span>
              </div>
            </div>

            <div className="match-hud-body">
              <div className="match-hud-aspect-pill">
                <Sparkles size={12} color="var(--aura-gold)" />
                <span>{activeDim.aspectName}</span>
              </div>
              <p className="match-hud-energy">{activeDim.energyType}</p>
              <p className="match-hud-quote">“{activeDim.quote}”</p>
            </div>

            {/* Mini Interactive Indicator Dots */}
            <div className="match-hud-dots">
              {DIMENSIONS.map((_, i) => (
                <span 
                  key={i} 
                  className={`match-hud-dot ${activeIdx === i ? 'active' : ''}`}
                  onClick={() => setActiveIdx(i)}
                  title={`Switch to dimension ${i + 1}`}
                />
              ))}
            </div>
          </div>

          {/* Inset Secondary Sunset Intimacy Photo */}
          <div className="match-about-inset-frame">
            <img 
              src="/aura/real-3.webp" 
              alt="Couple watching the sunset by the lake"
              loading="lazy"
            />
            <div className="match-about-inset-caption">
              <Sparkles size={11} color="var(--aura-gold)" />
              <span>More than a coincidence</span>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
