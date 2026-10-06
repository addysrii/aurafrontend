import React from 'react';
import { BOTANICALS } from '../constants/botanicals';

const PILLARS = [
  {
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5" />
      </svg>
    ),
    label: 'Love & Relationship Compatibility',
    desc: 'Understand romantic harmony, Venus placements, and emotional synergy between your charts.',
  },
  {
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 18V5" />
        <path d="M15 13a4.17 4.17 0 0 1-3-4 4.17 4.17 0 0 1-3 4" />
        <path d="M17.598 6.5A3 3 0 1 0 12 5a3 3 0 1 0-5.598 1.5" />
        <path d="M17.997 5.125a4 4 0 0 1 2.526 5.77" />
        <path d="M18 18a4 4 0 0 0 2-7.464" />
        <path d="M19.967 17.483A4 4 0 1 1 12 18a4 4 0 1 1-7.967-.517" />
        <path d="M6 18a4 4 0 0 1-2-7.464" />
        <path d="M6.003 5.125a4 4 0 0 0-2.526 5.77" />
      </svg>
    ),
    label: 'Personality & Communication',
    desc: 'Explore Mercury traits, intellectual rhythm, and how your minds connect naturally.',
  },
  {
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 3q1 4 4 6.5t3 5.5a1 1 0 0 1-14 0 5 5 0 0 1 1-3 1 1 0 0 0 5 0c0-2-1.5-3-1.5-5q0-2 2.5-4" />
      </svg>
    ),
    label: 'Chemistry & Attraction',
    desc: 'Unpack Mars and ascendant dynamics that spark magnetic excitement and physical resonance.',
  },
  {
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401" />
      </svg>
    ),
    label: 'Emotional Compatibility',
    desc: 'Moon sign depths, innate vulnerability, and intuitive comfort when you are together.',
  },
  {
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z" />
        <path d="M20 2v4" />
        <path d="M22 4h-4" />
        <circle cx="4" cy="20" r="2" />
      </svg>
    ),
    label: 'Energy & Connection',
    desc: 'Feel the subtle vibrational synergy of how your individual aura fields interact.',
  },
  {
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M2.992 16.342a2 2 0 0 1 .094 1.167l-1.065 3.29a1 1 0 0 0 1.236 1.168l3.413-.998a2 2 0 0 1 1.099.092 10 10 0 1 0-4.777-4.719" />
      </svg>
    ),
    label: 'Communication Styles',
    desc: 'Identify shared conversational cadence, love languages, and peaceful conflict resolution.',
  },
  {
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M19.414 14.414C21 12.828 22 11.5 22 9.5a5.5 5.5 0 0 0-9.591-3.676.6.6 0 0 1-.818.001A5.5 5.5 0 0 0 2 9.5c0 2.3 1.5 4 3 5.5l5.535 5.362a2 2 0 0 0 2.879.052 2.12 2.12 0 0 0-.004-3 2.124 2.124 0 1 0 3-3 2.124 2.124 0 0 0 3.004 0 2 2 0 0 0 0-2.828l-1.881-1.882a2.41 2.41 0 0 0-3.409 0l-1.71 1.71a2 2 0 0 1-2.828 0 2 2 0 0 1 0-2.828l2.823-2.762" />
      </svg>
    ),
    label: 'Long-Term Relationship Potential',
    desc: 'Vedic Kundli Ashtakoota and synastry insights to build an enduring, grounded future together.',
  },
];

export default function CompatibilitySection({ onJoin }) {
  return (
    <section id="home-compatibility" className="page-section">
      <div id="compatibility" style={{ position: 'absolute', top: -100 }} />
      <div className="page-content">
        {/* Botanical floral embellishments */}
        <div className="flowers-box">
          <img
            id="home-compat-flower-1"
            className="about-flowers left"
            alt=""
            src={BOTANICALS.lilyFlower}
          />
          <img
            id="home-compat-flower-2"
            className="about-flowers right"
            alt=""
            src={BOTANICALS.delicateStem}
          />
          <img
            id="home-compat-flower-3"
            className="about-flowers right"
            alt=""
            src={BOTANICALS.tulipStem}
          />
        </div>

        <div className="compat-head">
          <span className="compat-eyebrow">Astrological Compatibility</span>
          <h2 className="compat-title">
            Your birth chart. Your compatibility. <em>Your Aura.</em>
          </h2>
          <p className="compat-intro">
            Your birth details can reveal more than just your zodiac sign. Aura uses astrological insights to help you explore aspects of compatibility such as:
          </p>
        </div>

        <div className="compat-grid">
          {PILLARS.map((p, idx) => (
            <div key={idx} className="compat-card">
              <div className="compat-icon-wrap">
                {p.icon}
              </div>
              <div className="compat-card-content">
                <h3>{p.label}</h3>
                <p>{p.desc}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="compat-footer">
          <p className="compat-footnote">
            Discover what your stars say about your connection.
          </p>
          <button className="btn-outline" onClick={onJoin}>
            Explore Compatibility
          </button>
        </div>
      </div>
    </section>
  );
}
