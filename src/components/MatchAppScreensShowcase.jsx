import React, { useState } from 'react';
import { Sparkles, Compass, Heart, MessageCircle, ShieldCheck, CheckCircle2 } from 'lucide-react';

const APP_SCREENS = [
  {
    id: 'birthchart',
    tabTitle: 'Vedic Birth Chart',
    category: 'Astrological Synastry',
    headline: 'Your Complete Janma Kundali & Planetary Alignments',
    description: 'Beyond basic sun signs — Aura calculates your Sun, Moon, and Rising signs (Meena, Dhanu, Mithuna) and renders your full D1 Lagna Vedic Chart in real time.',
    features: [
      'Authentic D1 Lagna chart calculation',
      'Sun, Moon, and Ascendant placements with planetary degrees',
      'Vedic Nakshatras and planetary lordships (Mercury, Venus, Mars)',
    ],
    screenImg: '/aura/app_screens/screen-2.webp',
    icon: <Compass size={18} />,
  },
  {
    id: 'discovery',
    tabTitle: 'Match Discovery',
    category: 'Compatibility Engine',
    headline: 'Explore Profiles Guided by Celestial Resonance',
    description: 'Discover people who truly align with your energy. View instant compatibility percentages (+83% Sagittarius), elemental harmony, and shared lifestyle values.',
    features: [
      'Real-time synastry score calculation',
      'Zodiac compatibility indicators & planetary aspects',
      'Curated lifestyle highlights & Hallmark connection prompts',
    ],
    screenImg: '/aura/app_screens/screen-3.webp',
    icon: <Sparkles size={18} />,
  },
  {
    id: 'openers',
    tabTitle: 'AI Cosmic Openers',
    category: 'Smart Icebreakers',
    headline: 'Thoughtful Openers & Synastry Intuition',
    description: 'Never worry about what to say first. Aura generates personalized, clever conversation starters based on your unique astrological dynamics.',
    features: [
      'Cosmic Chemistry openers based on Venus & Mars synergy',
      'Smooth & Direct openers tailored to conversation flow',
      'Playful Wit and Trivia prompt suggestions with 1-tap insert',
    ],
    screenImg: '/aura/app_screens/screen-4.webp',
    icon: <MessageCircle size={18} />,
  },
  {
    id: 'welcome',
    tabTitle: 'Celestial Experience',
    category: 'Dating with a Higher Perspective',
    headline: 'Where Celestial Alignment Meets Modern Romance',
    description: 'Designed from the ground up for people seeking meaningful, long-term romantic resonance. No superficial algorithms or endless burnout.',
    features: [
      'Curated community of genuine individuals',
      'High-contrast luxury dark & champagne aesthetic',
      'Respectful, intentional matchmaking ecosystem',
    ],
    screenImg: '/aura/app_screens/screen-1.webp',
    icon: <Heart size={18} />,
  },
  {
    id: 'messages',
    tabTitle: 'Intentional Chat',
    category: 'Private Conversations',
    headline: 'Deep Conversations in a Safe Space',
    description: 'A dedicated conversation hub that prioritizes quality over quantity, featuring real story replies, mutual connections, and zero spam.',
    features: [
      'Clean message requests & active threads',
      'Story reaction sparks and mutual match notifications',
      'Built-in safety moderation and verification checks',
    ],
    screenImg: '/aura/app_screens/screen_dual_chat_bubbles.png',
    icon: <ShieldCheck size={18} />,
  },
  {
    id: 'verified',
    tabTitle: 'Verified Profiles',
    category: 'Authenticity First',
    headline: 'Real People with Deep Personality Insights',
    description: 'Explore detailed profiles featuring verified identity badges, numerology life paths, relationship goals, and real-life photos.',
    features: [
      '100% verified photo and identity authentication',
      'Numerology life path and planetary ruler cards',
      'Location, career, and core compatibility highlights',
    ],
    screenImg: '/aura/app_screens/screen_clean_n_icon.png',
    icon: <CheckCircle2 size={18} />,
  },
];

export default function MatchAppScreensShowcase({ onJoin }) {
  const [activeTab, setActiveTab] = useState(0);
  const current = APP_SCREENS[activeTab];

  return (
    <section className="aura-app-showcase-section" id="app-preview">
      {/* Section Head */}
      <div className="match-section-head">
        <span className="aura-app-eyebrow">
          <Sparkles size={15} /> Inside the Aura App
        </span>
        <h2 className="match-section-title">
          Dating with a <em>Higher Perspective.</em>
        </h2>
        <p className="match-section-subtitle">
          Experience real Vedic Janma Kundali calculations, synastry compatibility scores, and personalized AI icebreakers right on your phone.
        </p>
      </div>

      {/* Interactive Screen Tabs */}
      <div className="aura-app-tabs-row">
        {APP_SCREENS.map((screen, idx) => (
          <button
            key={screen.id}
            type="button"
            className={`aura-app-tab-btn ${idx === activeTab ? 'active' : ''}`}
            onClick={() => setActiveTab(idx)}
          >
            <span className="aura-app-tab-icon">{screen.icon}</span>
            <span className="aura-app-tab-text">{screen.tabTitle}</span>
          </button>
        ))}
      </div>

      {/* Main Device Showcase Display */}
      <div className="aura-app-display-card">
        {/* Left Side: Feature Details */}
        <div className="aura-app-details-col">
          <span className="aura-app-category-tag">{current.category}</span>
          <h3 className="aura-app-screen-headline">{current.headline}</h3>
          <p className="aura-app-screen-desc">{current.description}</p>

          <div className="aura-app-features-list">
            {current.features.map((feat, i) => (
              <div key={i} className="aura-app-feat-item">
                <div className="aura-app-feat-bullet">
                  <CheckCircle2 size={16} strokeWidth={2.5} />
                </div>
                <span>{feat}</span>
              </div>
            ))}
          </div>

          <div className="aura-app-cta-row">
            <button
              type="button"
              className="aura-app-get-started-btn"
              onClick={() => onJoin && onJoin(`App Screen: ${current.tabTitle}`)}
            >
              Get Early App Access
            </button>
            <span className="aura-app-badge-note">Available on iOS & Android</span>
          </div>
        </div>

        {/* Right Side: Realistic iPhone 16 Frame Displaying Actual App Screen */}
        <div className="aura-app-phone-col">
          <div className="aura-iphone-shell">
            {/* Dynamic Island */}
            <div className="aura-iphone-dynamic-island" />
            
            {/* Screen Content */}
            <div className="aura-iphone-screen-viewport">
              <img
                key={current.screenImg}
                src={current.screenImg}
                alt={current.headline}
                className="aura-iphone-screen-img"
                loading="eager"
              />
            </div>

            {/* Hardware Glance Accents */}
            <div className="aura-iphone-glare" />
          </div>
        </div>
      </div>
    </section>
  );
}
