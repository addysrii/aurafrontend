import React, { useState } from 'react';
import { Heart, Brain, Flame, Moon, Sparkles, MessageCircle, HeartHandshake, ArrowRight } from 'lucide-react';

const COMPATIBILITY_ASPECTS = [
  {
    id: 'love',
    icon: <Heart size={20} />,
    title: 'Affection & Warmth',
    desc: 'How you express tenderness, make someone feel special, and show care in the everyday quiet moments.',
  },
  {
    id: 'mind',
    icon: <Brain size={20} />,
    title: 'Conversation & Curiosity',
    desc: 'Late-night banter, sharing curious thoughts, and navigating disagreements with patience and humor.',
  },
  {
    id: 'spark',
    icon: <Flame size={20} />,
    title: 'Chemistry & Spark',
    desc: 'Natural attraction and mutual excitement—that instinctive pull when you are in each other’s presence.',
  },
  {
    id: 'emotion',
    icon: <Moon size={20} />,
    title: 'Emotional Safety',
    desc: 'Feeling completely comfortable letting your guard down, being vulnerable, and being understood without words.',
  },
  {
    id: 'energy',
    icon: <Sparkles size={20} />,
    title: 'Life Rhythm & Energy',
    desc: 'How your daily habits align: whether you recharge in quiet solitude or thrive on spontaneous weekend adventures.',
  },
  {
    id: 'talk',
    icon: <MessageCircle size={20} />,
    title: 'Communication Cadence',
    desc: 'Voice notes that feel effortless, no anxiety over response times, and dialogue that never feels forced.',
  },
  {
    id: 'longterm',
    icon: <HeartHandshake size={20} />,
    title: 'Shared Growth & Values',
    desc: 'Supporting each other’s dreams, standing together through life’s changes, and building a foundation that lasts.',
  },
];

const ZODIAC_SIGNS = [
  { name: 'Aries', element: 'Fire' },
  { name: 'Taurus', element: 'Earth' },
  { name: 'Gemini', element: 'Air' },
  { name: 'Cancer', element: 'Water' },
  { name: 'Leo', element: 'Fire' },
  { name: 'Virgo', element: 'Earth' },
  { name: 'Libra', element: 'Air' },
  { name: 'Scorpio', element: 'Water' },
  { name: 'Sagittarius', element: 'Fire' },
  { name: 'Capricorn', element: 'Earth' },
  { name: 'Aquarius', element: 'Air' },
  { name: 'Pisces', element: 'Water' },
];

const SYNASTRY_DATA = {
  'Taurus-Virgo': {
    score: '96%',
    type: 'Deep Earth Synergy',
    insight: 'Taurus provides unshakeable emotional grounding, while Virgo offers intellectual clarity and quiet care. A restful, lifelong partnership.',
  },
  'Cancer-Scorpio': {
    score: '94%',
    type: 'Intuitive Water Depth',
    insight: 'Unspoken emotional perception. Both crave depth over small talk and build an impenetrable sanctuary of mutual vulnerability and trust.',
  },
  'Libra-Gemini': {
    score: '92%',
    type: 'Intellectual & Conversational Spark',
    insight: 'Effortless banter and shared curiosity. You inspire each other’s ideas, appreciate culture, and maintain an unhurried, playful romance.',
  },
  'Leo-Sagittarius': {
    score: '93%',
    type: 'Radiant Fire Dynamic',
    insight: 'A warm, expansive dynamic fueled by adventure and mutual encouragement. Neither feels diminished in the presence of the other.',
  },
  'Capricorn-Pisces': {
    score: '90%',
    type: 'Anchor & Dreamer Balance',
    insight: 'The classic complementary dynamic: Capricorn provides structure and steadfast devotion, while Pisces reawakens wonder and emotional grace.',
  },
};

export default function DelmontCompatibility({ onJoinClick }) {
  const [activeAspect, setActiveAspect] = useState(0);
  const [sign1, setSign1] = useState('Taurus');
  const [sign2, setSign2] = useState('Virgo');

  const pairKey1 = `${sign1}-${sign2}`;
  const pairKey2 = `${sign2}-${sign1}`;
  const pairResult = SYNASTRY_DATA[pairKey1] || SYNASTRY_DATA[pairKey2] || {
    score: '89%',
    type: 'Complementary Energy Alignment',
    insight: 'Differing elemental rhythms foster natural curiosity, reciprocal learning, and lasting emotional appreciation when approached with patience.',
  };

  return (
    <section className="delmont-section" id="compatibility" style={{ background: 'var(--delmont-bg-elevated)' }}>
      <div className="delmont-container">
        {/* Section Header */}
        <div style={{ textAlign: 'center', maxWidth: '780px', margin: '0 auto 60px' }}>
          <div className="delmont-hero-pill" style={{ marginBottom: '16px' }}>
            <span className="delmont-hero-pill-dot" />
            <span>Astrology With Substance</span>
          </div>

          <h2 className="delmont-title">
            Your birth chart. Your compatibility. <em>Your Aura.</em>
          </h2>

          <p className="delmont-text" style={{ fontSize: '1.1rem', maxWidth: '640px', margin: '0 auto' }}>
            Aura moves past generic horoscope clichés. We look at the parts of your chart that actually matter in real life — how you express warmth, how you handle silence, what makes you laugh, and how you feel safe around someone new.
          </p>
        </div>

        {/* Signature Interactive Two-Column Stage */}
        <div className="delmont-compatibility-stage">
          {/* Left Column: 7 Dimensions List */}
          <div className="delmont-compat-pillars-col">
            <h3 style={{
              fontFamily: 'var(--delmont-font-serif)',
              fontSize: '1.65rem',
              color: 'var(--delmont-cream)',
              marginBottom: '20px',
              display: 'flex',
              alignItems: 'center',
              gap: '10px'
            }}>
              <span>The 7 Pillars of Harmony</span>
            </h3>

            <div className="delmont-compat-list">
              {COMPATIBILITY_ASPECTS.map((aspect, idx) => {
                const isActive = activeAspect === idx;
                return (
                  <div
                    key={aspect.id}
                    className={`delmont-compat-item ${isActive ? 'is-active' : ''}`}
                    onClick={() => setActiveAspect(idx)}
                    role="button"
                    tabIndex={0}
                  >
                    <div className="delmont-compat-icon-box">
                      {aspect.icon}
                    </div>
                    <div style={{ flex: 1 }}>
                      <div className="delmont-compat-item-title">
                        {aspect.title}
                      </div>
                      <div className="delmont-compat-item-desc">
                        {aspect.desc}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right Column: Interactive Synastry Calculator & Natal Chart Preview */}
          <div className="delmont-compat-interactive-col">
            {/* Interactive Calculator Card */}
            <div className="delmont-calculator-card">
              <div style={{ textAlign: 'center', marginBottom: '22px' }}>
                <span style={{
                  fontSize: '0.74rem',
                  textTransform: 'uppercase',
                  letterSpacing: '0.14em',
                  fontWeight: 600,
                  color: 'var(--delmont-gold)'
                }}>
                  Explore Sign Chemistry
                </span>
                <h4 style={{
                  fontFamily: 'var(--delmont-font-serif)',
                  fontSize: '1.6rem',
                  color: 'var(--delmont-cream)',
                  margin: '6px 0 0'
                }}>
                  See How Signs Harmonize
                </h4>
              </div>

              {/* Sign Selectors */}
              <div className="delmont-sign-pickers">
                <div className="delmont-sign-picker-group">
                  <label>Your Sign</label>
                  <select
                    value={sign1}
                    onChange={(e) => setSign1(e.target.value)}
                    className="delmont-sign-dropdown"
                  >
                    {ZODIAC_SIGNS.map((s) => (
                      <option key={s.name} value={s.name}>
                        {s.name} ({s.element})
                      </option>
                    ))}
                  </select>
                </div>

                <div className="delmont-sign-cross">×</div>

                <div className="delmont-sign-picker-group">
                  <label>Their Sign</label>
                  <select
                    value={sign2}
                    onChange={(e) => setSign2(e.target.value)}
                    className="delmont-sign-dropdown"
                  >
                    {ZODIAC_SIGNS.map((s) => (
                      <option key={s.name} value={s.name}>
                        {s.name} ({s.element})
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Synergy Score & Interpretation */}
              <div className="delmont-synergy-banner">
                <div className="delmont-synergy-score">{pairResult.score}</div>
                <div className="delmont-synergy-type">{pairResult.type}</div>
                <p className="delmont-synergy-text">{pairResult.insight}</p>
              </div>

              {/* Natal Chart Screen Snippet */}
              <div className="delmont-chart-preview-row">
                <img
                  src="/aura/app_screens/screen-2.webp"
                  alt="Aura Birth Chart and Synastry Breakdown"
                  className="delmont-chart-thumb"
                />
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: '0.86rem', fontWeight: 600, color: 'var(--delmont-cream)', marginBottom: '4px' }}>
                    Rooted in Real Birth Charts
                  </div>
                  <div style={{ fontSize: '0.78rem', color: 'var(--delmont-cream-muted)', lineHeight: 1.45 }}>
                    Your exact birth time and place map planetary houses, revealing the deeper truth behind your connection.
                  </div>
                </div>
              </div>

              <button
                type="button"
                className="delmont-btn delmont-btn-primary"
                style={{ width: '100%', justifyContent: 'center', marginTop: '20px' }}
                onClick={onJoinClick}
              >
                <span>See How Your Charts Align</span>
                <ArrowRight size={16} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
