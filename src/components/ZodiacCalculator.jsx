import React, { useState } from 'react';
import { Sparkles, Heart, Zap, Shield, Flame, Compass, ArrowRight } from 'lucide-react';

const ZODIAC_SIGNS = [
  { name: 'Aries', symbol: '♈', element: 'Fire', dates: 'Mar 21 - Apr 19' },
  { name: 'Taurus', symbol: '♉', element: 'Earth', dates: 'Apr 20 - May 20' },
  { name: 'Gemini', symbol: '♊', element: 'Air', dates: 'May 21 - Jun 20' },
  { name: 'Cancer', symbol: '♋', element: 'Water', dates: 'Jun 21 - Jul 22' },
  { name: 'Leo', symbol: '♌', element: 'Fire', dates: 'Jul 23 - Aug 22' },
  { name: 'Virgo', symbol: '♍', element: 'Earth', dates: 'Aug 23 - Sep 22' },
  { name: 'Libra', symbol: '♎', element: 'Air', dates: 'Sep 23 - Oct 22' },
  { name: 'Scorpio', symbol: '♏', element: 'Water', dates: 'Oct 23 - Nov 21' },
  { name: 'Sagittarius', symbol: '♐', element: 'Fire', dates: 'Nov 22 - Dec 21' },
  { name: 'Capricorn', symbol: '♑', element: 'Earth', dates: 'Dec 22 - Jan 19' },
  { name: 'Aquarius', symbol: '♒', element: 'Air', dates: 'Jan 20 - Feb 18' },
  { name: 'Pisces', symbol: '♓', element: 'Water', dates: 'Feb 19 - Mar 20' },
];

const COMPATIBILITY_RULES = {
  'Fire-Air': { score: 95, vibe: 'Electric & Magnetic', desc: 'Air fuels Fire’s ambition, while Fire brings passion and unstoppable momentum into Air’s intellectual world.' },
  'Fire-Fire': { score: 91, vibe: 'Inferno of Passion', desc: 'High intensity, bold adventures, and fierce loyalty. An unforgettable powerhouse dynamic.' },
  'Earth-Water': { score: 94, vibe: 'Harmonious Oasis', desc: 'Water enriches Earth’s grounded dreams; Earth creates an unshakable emotional sanctuary for Water.' },
  'Earth-Earth': { score: 89, vibe: 'Unshakeable Foundation', desc: 'Supreme reliability, shared aesthetic values, and a patient, luxurious relationship built to endure.' },
  'Air-Air': { score: 88, vibe: 'Telepathic Connection', desc: 'Infinite conversation, shared vision, intellectual stimulation, and effortless mutual freedom.' },
  'Water-Water': { score: 93, vibe: 'Soulmate Intuition', desc: 'Deep emotional empathy, psychic understanding without words, and boundless affection.' },
  'Fire-Water': { score: 79, vibe: 'Steam & Transformation', desc: 'Intense chemistry that challenges both partners to evolve into their highest cosmic potential.' },
  'Fire-Earth': { score: 81, vibe: 'Creative Catalyst', desc: 'Earth gives structure to Fire’s vision, creating real-world empire building.' },
  'Air-Water': { score: 78, vibe: 'Whimsical & Atmospheric', desc: 'A poetic dance between intellect and raw emotion, fostering boundless curiosity.' },
  'Air-Earth': { score: 82, vibe: 'Vision & Architecture', desc: 'Air generates boundless innovative dreams, while Earth designs the roadmap to make them real.' }
};

export default function ZodiacCalculator() {
  const [signA, setSignA] = useState(ZODIAC_SIGNS[4]); // Leo
  const [signB, setSignB] = useState(ZODIAC_SIGNS[8]); // Sagittarius

  const getCombination = (el1, el2) => {
    const key1 = `${el1}-${el2}`;
    const key2 = `${el2}-${el1}`;
    return COMPATIBILITY_RULES[key1] || COMPATIBILITY_RULES[key2] || { score: 85, vibe: 'Cosmic Mystery', desc: 'Complementary polarities that ignite sudden, intense fascination.' };
  };

  const comp = getCombination(signA.element, signB.element);

  return (
    <section id="calculator" className="calculator-section">
      <div className="section-header-centered">
        <div className="section-pill glass-pill">
          <Compass size={14} className="text-cyan" />
          <span>Interactive Synastry Simulator</span>
        </div>
        <h2 className="section-title">
          Test your astrological <br />
          <span className="gradient-text">chemistry in real time.</span>
        </h2>
        <p className="section-subtext">
          Select your sign and your prospective match's sign to preview your elemental synergy score.
        </p>
      </div>

      <div className="calculator-card glass-card">
        {/* Selector Grid */}
        <div className="calc-selector-row">
          {/* Sign A Column */}
          <div className="calc-column">
            <label className="calc-label">YOUR SIGN</label>
            <div className="calc-sign-selector">
              <span className="sign-symbol-large">{signA.symbol}</span>
              <div className="sign-select-meta">
                <span className="sign-name-bold">{signA.name}</span>
                <span className="sign-element-badge element-{signA.element.toLowerCase()}">{signA.element} Element</span>
              </div>
            </div>
            <div className="sign-pills-scroll">
              {ZODIAC_SIGNS.map((s) => (
                <button
                  key={s.name}
                  onClick={() => setSignA(s)}
                  className={`sign-mini-pill ${signA.name === s.name ? 'active' : ''}`}
                >
                  {s.symbol} {s.name}
                </button>
              ))}
            </div>
          </div>

          {/* Central Heart Vibe */}
          <div className="calc-center-badge">
            <div className="heart-circle-glow">
              <Heart size={28} className="heart-pulsing" fill="#EC4899" color="#EC4899" />
            </div>
            <span className="vs-tag">SYNASTRY</span>
          </div>

          {/* Sign B Column */}
          <div className="calc-column">
            <label className="calc-label">THEIR SIGN</label>
            <div className="calc-sign-selector">
              <span className="sign-symbol-large">{signB.symbol}</span>
              <div className="sign-select-meta">
                <span className="sign-name-bold">{signB.name}</span>
                <span className="sign-element-badge element-{signB.element.toLowerCase()}">{signB.element} Element</span>
              </div>
            </div>
            <div className="sign-pills-scroll">
              {ZODIAC_SIGNS.map((s) => (
                <button
                  key={s.name}
                  onClick={() => setSignB(s)}
                  className={`sign-mini-pill ${signB.name === s.name ? 'active' : ''}`}
                >
                  {s.symbol} {s.name}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Dynamic Calculation Result Box */}
        <div className="calc-result-box glass-pill">
          <div className="result-score-col">
            <div className="score-circular-metric">
              <span className="score-number">{comp.score}%</span>
              <span className="score-label">MATCH</span>
            </div>
          </div>

          <div className="result-info-col">
            <div className="result-vibe-header">
              <span className="vibe-title">{comp.vibe}</span>
              <span className="element-bridge-tag">{signA.element} + {signB.element}</span>
            </div>
            <p className="vibe-description-text">{comp.desc}</p>

            {/* Micro rating bars */}
            <div className="vibe-metrics-bars">
              <div className="vibe-metric-bar-item">
                <span className="bar-label">Passion</span>
                <div className="bar-track"><div className="bar-fill" style={{ width: `${Math.min(100, comp.score + 2)}%` }}></div></div>
              </div>
              <div className="vibe-metric-bar-item">
                <span className="bar-label">Intellect</span>
                <div className="bar-track"><div className="bar-fill" style={{ width: `${Math.min(100, comp.score - 4)}%` }}></div></div>
              </div>
              <div className="vibe-metric-bar-item">
                <span className="bar-label">Longevity</span>
                <div className="bar-track"><div className="bar-fill" style={{ width: `${Math.min(100, comp.score + 1)}%` }}></div></div>
              </div>
            </div>
          </div>

          <div className="result-cta-col">
            <a href="#download" className="btn-slice-primary calc-cta-btn">
              <span>Find your {signB.name}</span>
              <ArrowRight size={16} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
