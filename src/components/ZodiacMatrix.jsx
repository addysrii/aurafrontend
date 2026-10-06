import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, Heart, Compass, ArrowRight } from 'lucide-react';

const ZODIAC_LIST = [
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

const SYNASTRY_DATABASE = {
  'Fire-Air': { score: 96, dynamic: 'Electric & Magnetic Catalyst', desc: 'Air feeds Fire’s passions, while Fire inspires Air’s vision with bold momentum. You stimulate each other’s deepest ambitions.' },
  'Fire-Fire': { score: 92, dynamic: 'Powerhouse Resonance', desc: 'Fierce loyalty, playful romantic adventures, and spontaneous intensity. A dynamic that turns heads wherever you walk in.' },
  'Earth-Water': { score: 95, dynamic: 'Unshakable Sanctuary', desc: 'Water brings emotional richness into Earth’s grounded world; Earth gives Water the safest emotional anchor in existence.' },
  'Earth-Earth': { score: 90, dynamic: 'Empire Builders', desc: 'Supreme aesthetic taste, mutual reliability, and long-term values designed to endure lifetimes.' },
  'Air-Air': { score: 89, dynamic: 'Telepathic Banter', desc: 'Effortless 3 AM conversations, zero judgment, mutual freedom, and intellectual chemistry that never runs dry.' },
  'Water-Water': { score: 94, dynamic: 'Soulmate Intuition', desc: 'Boundless empathy, unspoken emotional telepathy, and poetic romantic adoration.' },
  'Fire-Water': { score: 82, dynamic: 'Steam & Evolution', desc: 'High tension that sparks deep personal transformation and unforgettable passion.' },
  'Fire-Earth': { score: 84, dynamic: 'Vision & Architecture', desc: 'Earth provides the structure to turn Fire’s wildest creative sparks into living reality.' },
  'Air-Water': { score: 81, dynamic: 'Poetic Atmosphere', desc: 'A curious intersection between sharp intellect and deep emotional intuition.' },
  'Air-Earth': { score: 83, dynamic: 'Strategic Harmony', desc: 'Air generates boundless innovative dreams, and Earth crafts the deliberate roadmap.' }
};

export default function ZodiacMatrix() {
  const [signA, setSignA] = useState(ZODIAC_LIST[4]); // Leo
  const [signB, setSignB] = useState(ZODIAC_LIST[8]); // Sagittarius

  const getPair = (e1, e2) => {
    const k1 = `${e1}-${e2}`;
    const k2 = `${e2}-${e1}`;
    return SYNASTRY_DATABASE[k1] || SYNASTRY_DATABASE[k2] || { score: 87, dynamic: 'Cosmic Polarity', desc: 'Complementary opposite signs that create immediate, magnetic intrigue.' };
  };

  const currentPair = getPair(signA.element, signB.element);

  return (
    <section id="matrix" className="luxury-matrix-section">
      <div className="matrix-container">
        <div className="matrix-header">
          <div className="luxury-capsule matrix-badge">
            <Compass size={14} className="text-gold" />
            <span className="font-syne">LIVE EPHEMERIS SIMULATOR</span>
          </div>

          <h2 className="matrix-title font-syne">
            Decode your synastry <br />
            <span className="gold-gradient-text">before you say hello.</span>
          </h2>

          <p className="matrix-sub">
            Select your placement and their placement to view live elemental chemistry, passion harmonics, and longevity scores.
          </p>
        </div>

        {/* Matrix Card */}
        <div className="matrix-luxury-card">
          <div className="matrix-selector-grid">
            {/* Column A */}
            <div className="matrix-col">
              <span className="matrix-col-label font-syne">YOUR SUN PLACEMENT</span>
              <div className="matrix-sign-display luxury-capsule">
                <span className="sign-glyph">{signA.symbol}</span>
                <div className="sign-meta-col">
                  <span className="sign-title font-syne">{signA.name}</span>
                  <span className="sign-element font-syne">{signA.element} Element</span>
                </div>
              </div>

              {/* Scrollable Mini Glyphs */}
              <div className="sign-pills-row">
                {ZODIAC_LIST.map((s) => (
                  <button
                    key={s.name}
                    className={`mini-sign-pill ${signA.name === s.name ? 'active-pill' : ''}`}
                    onClick={() => setSignA(s)}
                  >
                    <span>{s.symbol}</span>
                    <span className="font-syne">{s.name}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Central Heart Vibe */}
            <div className="matrix-center-dial">
              <div className="gold-radial-ring">
                <Heart size={26} fill="#E5B869" color="#E5B869" className="pulse-heart" />
              </div>
              <span className="font-syne dial-label">SYNASTRY</span>
            </div>

            {/* Column B */}
            <div className="matrix-col">
              <span className="matrix-col-label font-syne">THEIR SUN PLACEMENT</span>
              <div className="matrix-sign-display luxury-capsule">
                <span className="sign-glyph">{signB.symbol}</span>
                <div className="sign-meta-col">
                  <span className="sign-title font-syne">{signB.name}</span>
                  <span className="sign-element font-syne">{signB.element} Element</span>
                </div>
              </div>

              {/* Scrollable Mini Glyphs */}
              <div className="sign-pills-row">
                {ZODIAC_LIST.map((s) => (
                  <button
                    key={s.name}
                    className={`mini-sign-pill ${signB.name === s.name ? 'active-pill' : ''}`}
                    onClick={() => setSignB(s)}
                  >
                    <span>{s.symbol}</span>
                    <span className="font-syne">{s.name}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Results Shelf */}
          <div className="matrix-result-shelf luxury-capsule">
            <div className="result-score-block">
              <span className="score-num font-syne gold-gradient-text">{currentPair.score}%</span>
              <span className="score-sub font-syne">COMPATIBILITY</span>
            </div>

            <div className="result-info-block">
              <div className="result-title-row">
                <h4 className="result-heading font-syne">{currentPair.dynamic}</h4>
                <span className="result-element-tag font-syne">{signA.element} + {signB.element}</span>
              </div>
              <p className="result-desc">{currentPair.desc}</p>

              {/* Metric Breakdown Bars */}
              <div className="result-breakdown-row">
                <div className="result-bar-group">
                  <span className="bar-title font-syne">Passion</span>
                  <div className="bar-track">
                    <div className="bar-fill" style={{ width: `${Math.min(100, currentPair.score + 2)}%` }}></div>
                  </div>
                </div>
                <div className="result-bar-group">
                  <span className="bar-title font-syne">Intellect</span>
                  <div className="bar-track">
                    <div className="bar-fill" style={{ width: `${Math.min(100, currentPair.score - 3)}%` }}></div>
                  </div>
                </div>
                <div className="result-bar-group">
                  <span className="bar-title font-syne">Longevity</span>
                  <div className="bar-track">
                    <div className="bar-fill" style={{ width: `${Math.min(100, currentPair.score + 1)}%` }}></div>
                  </div>
                </div>
              </div>
            </div>

            <div className="result-action-block">
              <a href="#download" className="btn-luxury-gold">
                <span>Find Your {signB.name}</span>
                <ArrowRight size={16} />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
