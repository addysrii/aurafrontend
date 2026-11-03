import React, { useState, useEffect, useRef } from 'react';
import { 
  Heart, 
  MessageSquare, 
  ArrowRight, 
  Compass, 
  ShieldCheck, 
  ChevronRight,
  Sparkles,
  SlidersHorizontal
} from 'lucide-react';
import gsap from 'gsap';

const PRODUCT_STEPS = [
  {
    id: 'create',
    num: '01',
    category: 'Create Your Aura',
    tagline: 'Build your profile.',
    title: 'Create Your Aura',
    description: 'Build your profile and share the details that make you, you.',
    screen: '/aura/app_screens/create_aura_welcome.webp',
    alt: 'Aura Welcome and Create Your Aura onboarding screen',
    featureHighlight: {
      label: 'Create Your Aura',
      text: 'Begin your journey where celestial alignment meets modern romance.',
    },
    actionLabel: 'Create Your Aura',
  },
  {
    id: 'discovery',
    num: '02',
    category: 'Discover Matches',
    tagline: 'Astrological match scores.',
    title: 'Discover Matches Aligned With You',
    description: 'Browse people picked just for you. Every profile displays your celestial alignment, match scores, and fun prompt answers.',
    screen: '/aura/app_screens/real_discover_matches.webp',
    alt: 'Aura Discover Matches screen showing celestial alignment and match scores',
    featureHighlight: {
      label: 'Discover Matches',
      text: 'View astrological alignment percentages, elemental chemistry, and prompt answers before swiping.',
    },
    actionLabel: 'Discover Matches',
  },
  {
    id: 'compatibility',
    num: '03',
    category: 'Cosmic Synastry',
    tagline: 'Cosmic chemistry.',
    title: 'Discover Your Compatibility',
    description: 'Aura uses astrological insights to help you understand potential harmony, emotional depth, and natural chemistry with other users.',
    screen: '/aura/app_screens/real_synastry_veronica.webp',
    alt: 'Aura Cosmic Synastry and compatibility score screen',
    featureHighlight: {
      label: 'Cosmic Synastry',
      text: 'Understand emotional connection, communication styles, and mutual chemistry before saying hello.',
    },
    actionLabel: 'Check Compatibility',
  },
  {
    id: 'matrix',
    num: '04',
    category: 'Alignment Matrix',
    tagline: 'Earthly & cosmic filters.',
    title: 'The Celestial Sextant Matrix',
    description: 'Fine-tune who you meet across the Earthly Realm and Cosmic Blueprint — customize distance, age, and shared soul vibrations.',
    screen: '/aura/app_screens/real_alignment_matrix.webp',
    alt: 'Aura Celestial Sextant Alignment Matrix filter screen',
    featureHighlight: {
      label: 'Soul Vibrations',
      text: 'Filter by shared worldly devotions like astrology, travel, music, and fitness.',
    },
    actionLabel: 'Explore Filters',
  },
  {
    id: 'misshearts',
    num: '05',
    category: 'Meet Miss Hearts',
    tagline: 'Your 24/7 AI guide.',
    title: 'Your 24/7 AI Dating Helper',
    description: 'Never worry about what to say first. Tap Miss Hearts anytime for clever opening lines, fun date ideas, and personalized matching advice.',
    screen: '/aura/app_screens/real_miss_hearts_ai.webp',
    alt: 'Aura Miss Hearts 24/7 AI dating helper screen',
    featureHighlight: {
      label: 'Miss Hearts 💖',
      text: 'Clever conversation openers, witty date recommendations, and intuitive chemistry advice.',
    },
    actionLabel: 'Meet Miss Hearts',
  },
  {
    id: 'real',
    num: '06',
    category: 'Start Something Real',
    tagline: 'Connect and chat.',
    title: 'Start Something Real',
    description: 'Connect, chat, and see where the chemistry takes you in a private, encrypted celestial space.',
    screen: '/aura/app_screens/real_chat_veronica.webp',
    alt: 'Aura private chat with Veronica showing cosmic connection',
    featureHighlight: {
      label: 'Aligned Chemistry',
      text: 'Start meaningful conversations in an end-to-end encrypted private celestial space.',
    },
    actionLabel: 'Join the Waitlist',
  },
];

export default function DelmontHowItWorks({ onStepClick }) {
  const [activeStep, setActiveStep] = useState(0);
  const deviceRef = useRef(null);
  const narrativeRef = useRef(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    if (deviceRef.current) {
      gsap.fromTo(
        deviceRef.current,
        { opacity: 0.6, scale: 0.97 },
        { opacity: 1, scale: 1, duration: 0.5, ease: 'power2.out' }
      );
    }

    if (narrativeRef.current) {
      gsap.fromTo(
        narrativeRef.current.querySelectorAll('.narrative-fade-item'),
        { y: 15, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.45, stagger: 0.08, ease: 'power2.out' }
      );
    }
  }, [activeStep]);

  const current = PRODUCT_STEPS[activeStep];

  return (
    <section className="delmont-product-story-section" id="how-it-works">
      <div className="delmont-container">
        {/* Section Header */}
        <div className="delmont-product-story-header">
          <div className="delmont-hero-pill" style={{ marginBottom: '16px' }}>
            <span className="delmont-hero-pill-dot" />
            <span>How Aura Works</span>
          </div>

          <h2 className="delmont-product-story-title">
            Four steps to <em>something real.</em>
          </h2>

          <p className="delmont-product-story-subtitle">
            Your story starts with a match. Where it goes is up to you.
          </p>

          {/* Interactive Step Navigator */}
          <div className="delmont-product-step-tabs">
            {PRODUCT_STEPS.map((step, idx) => (
              <button
                key={step.id}
                type="button"
                className={`delmont-step-tab-btn ${activeStep === idx ? 'is-active' : ''}`}
                onClick={() => setActiveStep(idx)}
              >
                <span className="delmont-step-tab-num">{step.num}</span>
                <span className="delmont-step-tab-title">{step.category}</span>
                {activeStep === idx && <span className="delmont-step-tab-line" />}
              </button>
            ))}
          </div>
        </div>

        {/* Centerpiece Showcase Grid */}
        <div className="delmont-product-story-grid">
          {/* Left Column: Contextual Narrative */}
          <div className="delmont-story-narrative-col" ref={narrativeRef}>
            <div className="narrative-fade-item delmont-story-tag-row">
              <span className="delmont-story-stage-indicator">
                Step {current.num} of 0{PRODUCT_STEPS.length}
              </span>
              <span className="delmont-story-stage-cat">
                {current.tagline}
              </span>
            </div>

            <h3 className="narrative-fade-item delmont-story-main-title">
              {current.title}
            </h3>

            <p className="narrative-fade-item delmont-story-description">
              {current.description}
            </p>

            {/* In-App Feature Callout */}
            <div className="narrative-fade-item delmont-story-feature-highlight-card">
              <div className="delmont-highlight-icon-box">
                {activeStep === 0 && <ShieldCheck size={18} style={{ color: 'var(--delmont-gold)' }} />}
                {activeStep === 1 && <Compass size={18} style={{ color: 'var(--delmont-gold)' }} />}
                {activeStep === 2 && <Heart size={18} style={{ color: 'var(--delmont-gold)' }} />}
                {activeStep === 3 && <SlidersHorizontal size={18} style={{ color: 'var(--delmont-gold)' }} />}
                {activeStep === 4 && <Sparkles size={18} style={{ color: 'var(--delmont-gold)' }} />}
                {activeStep === 5 && <MessageSquare size={18} style={{ color: 'var(--delmont-gold)' }} />}
              </div>
              <div>
                <h4 className="delmont-highlight-title">{current.featureHighlight.label}</h4>
                <p className="delmont-highlight-desc">{current.featureHighlight.text}</p>
              </div>
            </div>

            {/* Interaction Row */}
            <div className="narrative-fade-item delmont-story-controls-row">
              <button
                type="button"
                className="delmont-btn delmont-btn-primary"
                onClick={onStepClick}
              >
                <span>{current.actionLabel}</span>
                <ArrowRight size={16} />
              </button>

              <button
                type="button"
                className="delmont-step-next-pill"
                onClick={() => setActiveStep((prev) => (prev + 1) % PRODUCT_STEPS.length)}
              >
                <span>Next Step</span>
                <ChevronRight size={15} />
              </button>
            </div>
          </div>

          {/* Right Column: Living Card Deck Showcase */}
          <div className="delmont-story-device-col">
            <div className="delmont-card-deck-stage" ref={deviceRef}>
              <div className="delmont-card-deck-glow" />

              {/* Ghost Card Back (Deepest Layer, subtle tilt) */}
              <div className="delmont-deck-card is-ghost-back" aria-hidden="true">
                <img 
                  src={PRODUCT_STEPS[(activeStep + 2) % PRODUCT_STEPS.length].screen} 
                  alt="" 
                  className="delmont-deck-img" 
                />
              </div>

              {/* Ghost Card Mid (Middle Layer, tilted offset) */}
              <div className="delmont-deck-card is-ghost-mid" aria-hidden="true">
                <img 
                  src={PRODUCT_STEPS[(activeStep + 1) % PRODUCT_STEPS.length].screen} 
                  alt="" 
                  className="delmont-deck-img" 
                />
              </div>

              {/* Active Step Card (Frameless & Tactile) */}
              <div className="delmont-deck-card is-active-card">
                <img
                  key={current.id}
                  src={current.screen}
                  alt={current.alt}
                  className="delmont-deck-img"
                  loading="lazy"
                />
                <div className="delmont-deck-floating-badge">
                  <span className="delmont-deck-badge-dot">✦</span>
                  <span className="delmont-deck-badge-text">{current.featureHighlight.label} · {current.tagline}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
