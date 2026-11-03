import React, { useState } from 'react';
import { 
  Sparkles, 
  Heart, 
  Compass, 
  RotateCcw, 
  MessageSquare, 
  ShieldCheck, 
  SlidersHorizontal,
  ChevronLeft,
  ChevronRight,
  ArrowRight,
  Check
} from 'lucide-react';

const SHOWCASE_ITEMS = [
  {
    id: 'misshearts',
    badge: 'AI Dating Helper',
    title: 'Meet Miss Hearts 💖',
    subtitle: 'Your 24/7 celestial wing-guide for effortless dating.',
    description: 'Never worry about what to say or where to go. Miss Hearts lives right in your app — tap her floating icon anytime for clever opening lines, creative date ideas, and real-time advice on how well you two match.',
    screen: '/aura/app_screens/real_miss_hearts_ai.webp',
    alt: 'Meet Miss Hearts 24/7 AI dating helper with clever openers and date advice',
    icon: <Sparkles size={16} />,
    features: [
      'Personalized witty icebreakers based on mutual synastry',
      'Curated date ideas tailored to your shared interests',
      'Instant advice on chemistry and conversation momentum'
    ]
  },
  {
    id: 'alignment',
    badge: 'The Celestial Sextant',
    title: 'The Alignment Matrix ✦',
    subtitle: 'Filter beyond surface metrics across two realms.',
    description: 'Dating preferences should reflect who you are inside and out. Switch between the Earthly Realm and Cosmic Blueprint to set physical radius, age range, height, and shared soul vibrations.',
    screen: '/aura/app_screens/real_alignment_matrix.webp',
    alt: 'Aura Celestial Sextant Alignment Matrix filter screen',
    icon: <SlidersHorizontal size={16} />,
    features: [
      'Dual mode: Earthly Realm distance & Cosmic Blueprint harmony',
      'Soul Vibrations: filter by astrology, travel, music, and fitness',
      'Stature & Stance preferences with customizable ranges'
    ]
  },
  {
    id: 'discover',
    badge: 'Curated Discovery',
    title: 'Discover Matches 🪐',
    subtitle: 'Browse profiles picked just for your cosmic frequency.',
    description: 'Every profile on Aura reveals more than standard selfies. See how well your stars align, your mutual astrological match score, and thoughtful prompt answers that reveal authentic personality.',
    screen: '/aura/app_screens/real_discover_matches.webp',
    alt: 'Aura Discover Matches screen showing celestial alignment and match scores',
    icon: <Compass size={16} />,
    features: [
      'Real-time astrological synergy and compatibility score',
      'Authentic prompt answers and lifestyle highlights',
      'Unhurried, intentional discovery without swipe fatigue'
    ]
  },
  {
    id: 'rewind',
    badge: 'Rewind & Filters',
    title: 'Rewind & Custom Filters ✨',
    subtitle: 'Second chances and fine-tuned control at your fingertips.',
    description: 'Passed someone by mistake? Tap Rewind on the top left to instantly bring them back. Use quick filters on the right to dial in horoscope compatibility, distance, and age preferences.',
    screen: '/aura/app_screens/real_rewind_filters.webp',
    alt: 'Aura Rewind and Filters screen allowing users to revisit passes',
    icon: <RotateCcw size={16} />,
    features: [
      'Instant 1-tap rewind to revisit accidental passes',
      'Horoscope and synastry filter controls',
      'Smart geolocation radius adjustments'
    ]
  },
  {
    id: 'synastry',
    badge: 'Cosmic Synastry',
    title: 'Cosmic Chemistry 🔮',
    subtitle: 'Understand emotional and communication resonance before saying hello.',
    description: 'Aura calculates astrological harmony across multiple dimensions — emotional depth, communication style, long-term synergy, and elemental balance.',
    screen: '/aura/app_screens/real_synastry_veronica.webp',
    alt: 'Aura Cosmic Synastry and 88% synergy score breakdown',
    icon: <Heart size={16} />,
    features: [
      '88% Synergy Score with elemental breakdown',
      'Venus, Mars, and Moon emotional compatibility',
      'Intuitive guidance on natural strengths and balance points'
    ]
  },
  {
    id: 'openers',
    badge: 'Thoughtful Openers',
    title: 'Conversation Starters 💬',
    subtitle: 'Skip awkward greetings with tailored icebreakers.',
    description: 'Looking for the right words? Aura generates witty, personality-tailored conversation starters — from cosmic chemistry openers to smooth, direct, or playful questions.',
    screen: '/aura/app_screens/real_icebreaker_prompts.webp',
    alt: 'Aura thoughtful conversation openers and witty icebreakers',
    icon: <MessageSquare size={16} />,
    features: [
      'Cosmic Chemistry openers tailored to your synastry',
      'Smooth & Direct conversation starters with 1-tap insertion',
      'Playful wit prompts that spark natural banter'
    ]
  },
  {
    id: 'admirers',
    badge: 'Cosmic Admirers',
    title: 'Admirers & Your Orbit 🪐',
    subtitle: 'See who swiped right and resonated with your astrological chart.',
    description: 'When someone likes your profile or aligns with your chart, they appear in your orbit so you can match and chat instantly. Filter easily by 80%+ Harmony, 24+ Gunas, or Super Auras.',
    screen: '/aura/app_screens/real_admirers_orbit.webp',
    alt: 'Aura Cosmic Admirers screen showing Your Orbit and harmony filters',
    icon: <Heart size={16} />,
    features: [
      'Filter admirers by 80%+ Harmony, 24+ Gunas, or Super Auras',
      'Artistic hand-drawn celestial orbit and tranquil ambiance',
      'Instant matching when romantic charts naturally align'
    ]
  },
  {
    id: 'synastry_match',
    badge: '36-Guna Synastry',
    title: 'Align Your Cosmic Match 🌌',
    subtitle: 'Vedic compatibility, Bhakoot, and planetary chemistry.',
    description: 'Connect on Discover to unveil your live 36-Guna Kundali Milan, Bhakoot, and planetary harmony right within your synastry deck.',
    screen: '/aura/app_screens/real_synastry_illustration.webp',
    alt: 'Aura 36-Guna Vedic Synastry and planetary harmony screen',
    icon: <Sparkles size={16} />,
    features: [
      'Authentic 36-Guna Kundali Milan synastry calculations',
      'Detailed Bhakoot and planetary harmony breakdowns',
      'Unified multi-tab view across Chart, Synastry, and Prompts'
    ]
  },
  {
    id: 'profile_preview',
    badge: 'Profile Preview',
    title: 'Discover Profile Preview 👤',
    subtitle: 'How other members experience you in Discover.',
    description: 'Enjoy a clean, high-resolution profile showcase highlighting your astrological harmony (98% Sagittarius), verified location, passions, and authentic moments.',
    screen: '/aura/app_screens/real_profile_preview_aditya.webp',
    alt: 'Aura Discover Profile Preview showing Aditya 22 and 98% Sagittarius synergy',
    icon: <Compass size={16} />,
    features: [
      '98% Astrological synergy score indicator',
      'Verified location and authentic landscape photography',
      'One-tap toggle between light and dark discovery view'
    ]
  },
  {
    id: 'plans',
    badge: 'Membership Tiers',
    title: 'Aura Membership Plans 🌟',
    subtitle: 'Choose the membership that aligns with your dating goals.',
    description: 'From Basic to Premium, Elite, and Platinum — unlock unlimited swipes, unlimited questions with Miss Hearts, weekly Super Auras with personalized notes, and full synastry chart access.',
    screen: '/aura/app_screens/real_aura_plans.webp',
    alt: 'Aura Plans and Membership tier screen',
    icon: <ShieldCheck size={16} />,
    features: [
      'Unlimited questions with Miss Hearts 24/7 AI helper',
      'Super Auras per week with custom introductory notes',
      'Daily rewinds and see admirers who liked your profile'
    ]
  },
  {
    id: 'chat',
    badge: 'Celestial Chat',
    title: 'Star-Aligned Chat 💫',
    subtitle: 'Private conversations designed to flow naturally.',
    description: 'Step into an intimate, end-to-end encrypted messaging space where your shared astrological insights and conversation prompts stay right within reach.',
    screen: '/aura/app_screens/real_chat_veronica.webp',
    alt: 'Aura Private Celestial Chat with aligned connection',
    icon: <MessageSquare size={16} />,
    features: [
      'End-to-end encrypted private conversations',
      'In-chat synastry cues and shared interest bookmarks',
      'Distraction-free, high-connection communication'
    ]
  }
];

export default function DelmontAppShowcase({ onJoinClick }) {
  const [activeIdx, setActiveIdx] = useState(0);
  const current = SHOWCASE_ITEMS[activeIdx];

  const handlePrev = () => {
    setActiveIdx((prev) => (prev === 0 ? SHOWCASE_ITEMS.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setActiveIdx((prev) => (prev === SHOWCASE_ITEMS.length - 1 ? 0 : prev + 1));
  };

  return (
    <section className="delmont-section" id="app-showcase" style={{ background: 'var(--delmont-bg)', padding: '90px 0' }}>
      <div className="delmont-container">
        {/* Masthead */}
        <div style={{ textAlign: 'center', maxWidth: '720px', margin: '0 auto 48px' }}>
          <div className="delmont-hero-pill" style={{ marginBottom: '16px' }}>
            <span className="delmont-hero-pill-dot" />
            <span>Real App Experience</span>
          </div>

          <h2 className="delmont-title" style={{ fontSize: 'clamp(2.1rem, 4vw, 3.2rem)', marginBottom: '18px' }}>
            Inside the <em>Aura</em> app.
          </h2>

          <p className="delmont-text" style={{ fontSize: '1.05rem', margin: 0, color: 'var(--delmont-cream-muted)' }}>
            Every screen is crafted for genuine romance. Explore the actual features — from our 24/7 AI dating helper Miss Hearts to the Celestial Alignment Matrix and synastry compatibility.
          </p>
        </div>

        {/* Horizontal Navigation Chips */}
        <div className="delmont-app-chips-wrap">
          <div className="delmont-app-chips-scroll">
            {SHOWCASE_ITEMS.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                className={`delmont-app-chip-btn ${activeIdx === idx ? 'is-active' : ''}`}
                onClick={() => setActiveIdx(idx)}
              >
                <span className="delmont-app-chip-icon">{item.icon}</span>
                <span>{item.title.split(' ')[0]} {item.title.split(' ')[1] || ''}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Feature Showcase Grid */}
        <div className="delmont-app-showcase-stage">
          {/* LEFT: Phone Mockup Frame */}
          <div className="delmont-app-phone-col">
            <div className="delmont-app-phone-glow" />
            
            <div className="delmont-app-phone-frame">
              {/* Dynamic Island Pill */}
              <div className="delmont-app-dynamic-island" />
              
              <img 
                key={current.id}
                src={current.screen} 
                alt={current.alt}
                className="delmont-app-phone-screen"
                loading="lazy"
              />

              {/* Floating Bottom Badge */}
              <div className="delmont-app-screen-badge">
                <span className="delmont-deck-badge-dot">✦</span>
                <span>{current.badge}</span>
              </div>
            </div>

            {/* Prev / Next controls below phone */}
            <div className="delmont-app-phone-nav-row">
              <button
                type="button"
                className="delmont-app-nav-btn"
                onClick={handlePrev}
                aria-label="Previous screen"
              >
                <ChevronLeft size={18} />
              </button>
              <span className="delmont-app-counter">
                {activeIdx + 1} / {SHOWCASE_ITEMS.length}
              </span>
              <button
                type="button"
                className="delmont-app-nav-btn"
                onClick={handleNext}
                aria-label="Next screen"
              >
                <ChevronRight size={18} />
              </button>
            </div>
          </div>

          {/* RIGHT: Descriptive Content Card */}
          <div className="delmont-app-content-col">
            <div className="delmont-app-badge-pill">
              <span className="delmont-hero-pill-dot" />
              <span>{current.badge}</span>
            </div>

            <h3 className="delmont-app-item-title">
              {current.title}
            </h3>

            <p className="delmont-app-item-subtitle">
              {current.subtitle}
            </p>

            <p className="delmont-app-item-desc">
              {current.description}
            </p>

            {/* 3 Key Capabilities */}
            <div className="delmont-app-features-list">
              {current.features.map((feat, i) => (
                <div key={i} className="delmont-app-feat-row">
                  <div className="delmont-app-feat-check">
                    <Check size={14} style={{ color: 'var(--delmont-gold)' }} />
                  </div>
                  <span>{feat}</span>
                </div>
              ))}
            </div>

            {/* CTAs */}
            <div className="delmont-app-cta-row">
              <button
                type="button"
                className="delmont-btn delmont-btn-primary"
                onClick={onJoinClick}
              >
                <span>Join the Waitlist</span>
                <ArrowRight size={16} />
              </button>

              <button
                type="button"
                className="delmont-app-next-btn"
                onClick={handleNext}
              >
                <span>Explore Next Screen</span>
                <ChevronRight size={15} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

