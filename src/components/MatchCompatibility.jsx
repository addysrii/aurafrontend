import React, { useState } from 'react';
import { Heart, Brain, Flame, Moon, Sparkles, HeartHandshake, ShieldCheck, CheckCircle2, Smartphone, Orbit, ArrowRight } from 'lucide-react';

const DIMENSIONS = [
  {
    id: 'love',
    icon: <Heart size={19} strokeWidth={2.2} />,
    title: 'Love & Relationship Compatibility',
    tag: 'Venus & Synastry',
    planet: 'Venus ♀',
    glyph: '♀',
    score: 96,
    aspect: 'Trine 120° · 7th & 5th House Alignment',
    summary: 'Harmonious Venus synastry creating natural emotional warmth, mutual attraction, and enduring romantic connection.',
    energy: 'Harmonious Flow · High Affection',
  },
  {
    id: 'chemistry',
    icon: <Flame size={19} strokeWidth={2.2} />,
    title: 'Chemistry & Physical Attraction',
    tag: 'Mars & Ascendant',
    planet: 'Mars ♂',
    glyph: '♂',
    score: 98,
    aspect: 'Sextile 60° · Magnetic Ascendant Resonance',
    summary: 'Instinctual physical spark, dynamic magnetic excitement, and an unspoken visceral pull between your charts.',
    energy: 'Magnetic Chemistry · Instant Spark',
  },
  {
    id: 'emotional',
    icon: <Moon size={19} strokeWidth={2.2} />,
    title: 'Emotional Compatibility & Safety',
    tag: 'Moon Signs',
    planet: 'Moon ☽',
    glyph: '☽',
    score: 94,
    aspect: 'Trine 120° · Intuitive Empathy',
    summary: 'Deep emotional safety, empathetic vulnerability, and intuitive comfort where both partners feel truly seen.',
    energy: 'Deep Vulnerability · Intuitive Bond',
  },
  {
    id: 'personality',
    icon: <Brain size={19} strokeWidth={2.2} />,
    title: 'Personality & Mental Rapport',
    tag: 'Mercury Alignment',
    planet: 'Mercury ☿',
    glyph: '☿',
    score: 92,
    aspect: 'Trine 120° · Intellectual Rhythm',
    summary: 'Complementary conversational rhythms, effortless intellectual banter, and mutual understanding of perspectives.',
    energy: 'Effortless Banter · Shared Wit',
  },
  {
    id: 'longterm',
    icon: <HeartHandshake size={19} strokeWidth={2.2} />,
    title: 'Long-Term Destiny & Trust',
    tag: 'Jupiter & Saturn',
    planet: 'Jupiter ♃ & Saturn ♄',
    glyph: '♃',
    score: 97,
    aspect: '36 Gunas Vedic Ashtakoota Alignment',
    summary: 'Vedic Janma Kundali endurance, mutual life milestones, grounded loyalty, and lifelong spiritual foundation of trust.',
    energy: 'Lifelong Stability · Aligned Values',
  },
];

// 12 Zodiac signs with degrees for the celestial wheel
const ZODIAC_SIGNS = [
  { symbol: '♈', name: 'Aries', deg: 0 },
  { symbol: '♉', name: 'Taurus', deg: 30 },
  { symbol: '♊', name: 'Gemini', deg: 60 },
  { symbol: '♋', name: 'Cancer', deg: 90 },
  { symbol: '♌', name: 'Leo', deg: 120, highlight: true },
  { symbol: '♍', name: 'Virgo', deg: 150 },
  { symbol: '♎', name: 'Libra', deg: 180 },
  { symbol: '♏', name: 'Scorpio', deg: 210 },
  { symbol: '♐', name: 'Sagittarius', deg: 240, highlight: true },
  { symbol: '♑', name: 'Capricorn', deg: 270 },
  { symbol: '♒', name: 'Aquarius', deg: 300 },
  { symbol: '♓', name: 'Pisces', deg: 330 },
];

export default function MatchCompatibility({ onJoin }) {
  const [activeDimId, setActiveDimId] = useState('love');
  const [viewMode, setViewMode] = useState('wheel'); // 'wheel' | 'chart'
  const activeDim = DIMENSIONS.find((d) => d.id === activeDimId) || DIMENSIONS[0];

  return (
    <section id="compatibility" className="match-compat-graphic-section">
      {/* 1. High-Fashion Editorial Header */}
      <div className="match-compat-header">
        <div className="match-category-badge">
          <Sparkles size={13} color="var(--aura-gold)" />
          <span>ASTROLOGICAL COMPATIBILITY</span>
        </div>

        <h2 className="match-compat-title-clean">
          Your Birth Chart. Your Compatibility.{' '}
          <span className="match-compat-gold-accent">Your Aura.</span>
        </h2>

        <p className="match-compat-subtitle-clean">
          Your birth details reveal far more than surface sun signs. Aura calculates multi-layered natal synastry aspects to uncover true cosmic connection:
        </p>
      </div>

      {/* 2. Interactive Graphic Showcase (Split Visual Layout) */}
      <div className="match-compat-graphic-showcase">
        {/* Left Visual Column: Interactive Astrological Synastry Chamber */}
        <div className="match-compat-visual-column">
          <div className="match-compat-chart-card">
            {/* Ambient Celestial Glow */}
            <div className="match-chart-glow-layer" aria-hidden="true" />

            {/* Top Bar with Match Percentage & Celestial Pairs */}
            <div className="match-chart-top-bar">
              <div className="match-chart-pair-info">
                <span className="match-chart-pair-names">♌ Leo &amp; ♐ Sagittarius</span>
                <span className="match-chart-pair-sub">Trine 120° · Grand Fire Synastry</span>
              </div>

              {/* View Switcher: Radar vs App Screen */}
              <div className="match-compat-view-toggle">
                <button
                  type="button"
                  className={`match-view-toggle-btn ${viewMode === 'wheel' ? 'active' : ''}`}
                  onClick={() => setViewMode('wheel')}
                  title="View Synastry Aspect Wheel"
                >
                  <Orbit size={14} />
                  <span>Radar</span>
                </button>
                <button
                  type="button"
                  className={`match-view-toggle-btn ${viewMode === 'chart' ? 'active' : ''}`}
                  onClick={() => setViewMode('chart')}
                  title="View In-App Kundali Chart"
                >
                  <Smartphone size={14} />
                  <span>App Screen</span>
                </button>
              </div>

              <div className="match-chart-score-pill">
                <span className="match-chart-score-num">{activeDim.score}%</span>
                <span className="match-chart-score-label">MATCH</span>
              </div>
            </div>

            {/* Central Graphic Stage */}
            <div className="match-chart-wheel-stage">
              {viewMode === 'wheel' ? (
                /* Pure Vector Celestial Synastry Wheel (No Flowers, No Overlap) */
                <div className="match-synastry-wheel-wrap">
                  <svg 
                    viewBox="0 0 340 340" 
                    className="match-synastry-wheel-svg"
                    aria-label="Celestial Synastry Wheel"
                  >
                    {/* Concentric Celestial Orbit Rings */}
                    <circle cx="170" cy="170" r="158" fill="none" stroke="rgba(200, 157, 94, 0.22)" strokeWidth="1" strokeDasharray="3 4" />
                    <circle cx="170" cy="170" r="142" fill="none" stroke="rgba(200, 157, 94, 0.45)" strokeWidth="1.5" />
                    <circle cx="170" cy="170" r="115" fill="none" stroke="rgba(255, 255, 255, 0.12)" strokeWidth="1" strokeDasharray="2 3" />
                    <circle cx="170" cy="170" r="82" fill="none" stroke="rgba(200, 157, 94, 0.3)" strokeWidth="1" />
                    <circle cx="170" cy="170" r="42" fill="rgba(200, 157, 94, 0.1)" stroke="var(--aura-gold)" strokeWidth="1.5" />

                    {/* Degree Ticks */}
                    {[...Array(24)].map((_, i) => {
                      const angle = (i * 15 * Math.PI) / 180;
                      const x1 = 170 + 138 * Math.cos(angle);
                      const y1 = 170 + 138 * Math.sin(angle);
                      const x2 = 170 + (i % 2 === 0 ? 146 : 142) * Math.cos(angle);
                      const y2 = 170 + (i % 2 === 0 ? 146 : 142) * Math.sin(angle);
                      return (
                        <line 
                          key={i} 
                          x1={x1} 
                          y1={y1} 
                          x2={x2} 
                          y2={y2} 
                          stroke={i % 2 === 0 ? "rgba(200, 157, 94, 0.6)" : "rgba(255, 255, 255, 0.2)"} 
                          strokeWidth="1" 
                        />
                      );
                    })}

                    {/* Grand Fire Trine Aspect Connection Beam (Leo 120° to Sagittarius 240°) */}
                    <path
                      d="M 270 227 L 70 227 L 170 54 Z"
                      fill="rgba(200, 157, 94, 0.08)"
                      stroke="var(--aura-gold)"
                      strokeWidth="1.5"
                      strokeDasharray="4 3"
                    />

                    {/* Glowing Connection Line between Leo and Sagittarius */}
                    <line 
                      x1="270" y1="227" 
                      x2="70" y2="227" 
                      stroke="#E2B574" 
                      strokeWidth="2.5" 
                      strokeLinecap="round" 
                      filter="drop-shadow(0 0 6px rgba(226, 181, 116, 0.8))"
                    />

                    {/* 12 Zodiac Glyphs */}
                    {ZODIAC_SIGNS.map((z, idx) => {
                      const rad = (z.deg * Math.PI) / 180 - Math.PI / 2;
                      const x = 170 + 128 * Math.cos(rad);
                      const y = 170 + 128 * Math.sin(rad);
                      return (
                        <g key={idx}>
                          {z.highlight && (
                            <circle 
                              cx={x} 
                              cy={y} 
                              r="13" 
                              fill="rgba(200, 157, 94, 0.25)" 
                              stroke="var(--aura-gold)" 
                              strokeWidth="1.5" 
                            />
                          )}
                          <text
                            x={x}
                            y={y + 4}
                            textAnchor="middle"
                            fontSize={z.highlight ? "14" : "11"}
                            fontWeight={z.highlight ? "700" : "500"}
                            fill={z.highlight ? "#E2B574" : "rgba(255, 255, 255, 0.65)"}
                          >
                            {z.symbol}
                          </text>
                        </g>
                      );
                    })}

                    {/* Center Active Planet Hub */}
                    <circle cx="170" cy="170" r="32" fill="#18102A" stroke="var(--aura-gold)" strokeWidth="1.8" />
                    <text 
                      x="170" 
                      y="176" 
                      textAnchor="middle" 
                      fontSize="18" 
                      fontWeight="700" 
                      fill="#FFFDF8"
                    >
                      {activeDim.glyph}
                    </text>
                  </svg>

                  {/* Floating Planet Callout */}
                  <div className="match-chart-planet-callout">
                    <span className="match-planet-glyph">{activeDim.planet}</span>
                    <span className="match-planet-aspect">{activeDim.aspect}</span>
                  </div>

                  {/* Clean Mini Inset Linking to App Screen */}
                  <button 
                    type="button" 
                    className="match-synastry-app-preview-chip"
                    onClick={() => setViewMode('chart')}
                  >
                    <img 
                      src="/aura/app_screens/screen-2.webp" 
                      alt="Mini App Screen Preview" 
                      className="match-mini-screen-img"
                    />
                    <span>View In-App Chart →</span>
                  </button>
                </div>
              ) : (
                /* Titanium Phone Preview Mode (Unobstructed, Full Resolution) */
                <div className="match-chart-full-screen-wrap">
                  <div className="match-chart-phone-frame">
                    <div className="match-chart-app-notch" />
                    <img 
                      src="/aura/app_screens/screen-2.webp" 
                      alt="Aura Real Birth Chart & Kundli Screen"
                      className="match-chart-app-screen-full"
                    />
                  </div>
                  <button 
                    type="button" 
                    className="match-back-to-wheel-chip"
                    onClick={() => setViewMode('wheel')}
                  >
                    <Orbit size={13} />
                    <span>Back to Synastry Radar</span>
                  </button>
                </div>
              )}
            </div>

            {/* Bottom Active Dimension Summary */}
            <div className="match-chart-summary-bar">
              <div className="match-chart-active-icon">
                {activeDim.icon}
              </div>
              <div className="match-chart-active-text">
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 2 }}>
                  <h4 className="match-chart-active-title">{activeDim.title}</h4>
                  <span className="match-chart-active-pill">{activeDim.energy}</span>
                </div>
                <p className="match-chart-active-desc">{activeDim.summary}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: 5 Core Graphic Interactive Dimension Cards */}
        <div className="match-compat-dimensions-column">
          <div className="match-dimensions-list">
            {DIMENSIONS.map((item) => {
              const isActive = item.id === activeDimId;
              const radius = 17;
              const circumference = 2 * Math.PI * radius;
              const offset = circumference - (item.score / 100) * circumference;

              return (
                <div
                  key={item.id}
                  className={`match-dimension-graphic-card ${isActive ? 'is-active' : ''}`}
                  onClick={() => {
                    setActiveDimId(item.id);
                    if (onJoin) onJoin(item.title);
                  }}
                  role="button"
                  tabIndex={0}
                >
                  {/* Left Icon Pill */}
                  <div className={`match-dimension-icon-badge ${isActive ? 'active-icon' : ''}`}>
                    {item.icon}
                  </div>

                  {/* Middle Content */}
                  <div className="match-dimension-info">
                    <div className="match-dimension-top-row">
                      <span className="match-dimension-tag">{item.tag}</span>
                      <span className="match-dimension-planet-tag">{item.planet}</span>
                    </div>
                    <h3 className="match-dimension-title">{item.title}</h3>
                    <p className="match-dimension-aspect-sub">{item.aspect.split('·')[0]}</p>
                  </div>

                  {/* Right Score Circular Meter */}
                  <div className="match-dimension-gauge-col">
                    <svg width="42" height="42" viewBox="0 0 42 42">
                      <circle
                        cx="21"
                        cy="21"
                        r={radius}
                        fill="none"
                        stroke="rgba(200, 157, 94, 0.16)"
                        strokeWidth="3.2"
                      />
                      <circle
                        cx="21"
                        cy="21"
                        r={radius}
                        fill="none"
                        stroke={isActive ? "var(--aura-gold)" : "#8C6228"}
                        strokeWidth="3.2"
                        strokeDasharray={circumference}
                        strokeDashoffset={offset}
                        strokeLinecap="round"
                        transform="rotate(-90 21 21)"
                        style={{ transition: 'stroke-dashoffset 0.6s ease' }}
                      />
                      <text
                        x="21"
                        y="25"
                        textAnchor="middle"
                        fontSize="11"
                        fontWeight="800"
                        fill="var(--aura-obsidian)"
                      >
                        {item.score}%
                      </text>
                    </svg>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="match-compat-action-bar">
            <button
              type="button"
              className="match-compat-cta-btn"
              onClick={() => onJoin && onJoin('Discover Synastry')}
            >
              <Sparkles size={16} />
              <span>Calculate Your Astrological Compatibility</span>
              <ArrowRight size={16} />
            </button>
            <p className="match-compat-cta-caption">
              🔒 100% Free early access • Real planetary degree calculations
            </p>
          </div>
        </div>
      </div>

      {/* 3. Bottom Graphic Artwork Banner: Celestial Synastry Zodiac Art */}
      <div className="match-compat-zodiac-art-banner">
        <div className="match-art-banner-img-wrap">
          <img 
            src="/assets/synastry_hands_zodiac.png" 
            alt="Astronomical Synastry Zodiac Constellations"
            className="match-art-banner-img"
          />
          <div className="match-art-banner-overlay" />
        </div>

        <div className="match-art-banner-content">
          <div className="match-category-badge" style={{ marginBottom: 12 }}>
            <ShieldCheck size={14} color="var(--aura-gold)" />
            <span>PRECISION VEDIC JANMA KUNDALI</span>
          </div>
          <h3 className="match-art-banner-title">
            Calculated down to the exact geographical minute of your birth.
          </h3>
          <p className="match-art-banner-desc">
            Not newspaper sun-sign horoscopes. Aura calculates precision planetary degrees across your D1 Janma Kundali and synastry aspects to uncover true cosmic compatibility.
          </p>

          <div className="match-art-pills-row">
            <div className="match-art-pill">
              <CheckCircle2 size={14} color="var(--aura-gold)" />
              <span>36 Gunas Ashtakoota Synastry</span>
            </div>
            <div className="match-art-pill">
              <CheckCircle2 size={14} color="var(--aura-gold)" />
              <span>D1 Lagna &amp; 7th House Synergies</span>
            </div>
            <div className="match-art-pill">
              <CheckCircle2 size={14} color="var(--aura-gold)" />
              <span>Venus &amp; Mars Magnetic Mechanics</span>
            </div>
          </div>
        </div>
      </div>

      {/* 4. Footnote */}
      <div className="match-compat-footnote-box" style={{ marginTop: 28 }}>
        <Sparkles size={16} color="var(--aura-gold)" />
        <p className="match-compat-footnote-text">
          Discover what your stars say about your connection.
        </p>
      </div>
    </section>
  );
}
