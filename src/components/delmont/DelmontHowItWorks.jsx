import React, { useState, useEffect, useRef } from 'react';
import { 
  Heart, 
  MessageSquare, 
  ArrowRight, 
  Compass, 
  ShieldCheck, 
  ChevronRight 
} from 'lucide-react';
import gsap from 'gsap';

const PRODUCT_STEPS = [
  {
    id: 'expression',
    num: '01',
    category: 'The Expression',
    tagline: 'See who they really are.',
    title: 'Profiles that feel like meeting someone in person.',
    description: 
      'Rather than rapid-fire swipe decks, Aura presents profiles with genuine presence. You see their verified identity, authentic expressions, and what grounds them before taking a step.',
    screen: '/aura/app_screens/screen-3.webp',
    alt: 'Aura Candidate Profile Screen showing Anika',
    featureHighlight: {
      label: 'Verified Presence',
      text: 'Selfie-verified members only. You always know you are speaking with someone real.',
    },
    actionLabel: 'See Anika’s Profile',
  },
  {
    id: 'prompt',
    num: '02',
    category: 'The Prompt Like',
    tagline: 'Connect with a specific thought.',
    title: 'Attraction starts with a single detail.',
    description: 
      'You don’t swipe blindly on a whole person. Aura lets you like a Sunday habit, a candid answer, or a reflection—turning your first reaction into an effortless conversation starter.',
    screen: '/aura/app_screens/screen-3.webp',
    alt: 'Liking a specific prompt on Aura profile',
    featureHighlight: {
      label: 'Reply to a Detail',
      text: '“Comfortable silence over morning espresso” — liked with an opening thought.',
    },
    actionLabel: 'Experience Detail Liking',
  },
  {
    id: 'synastry',
    num: '03',
    category: 'Cosmic Compatibility',
    tagline: 'Understand the unspoken rhythm.',
    title: 'Compatibility that goes deeper than small talk.',
    description: 
      'Before a word is exchanged, Aura shows you how your energies naturally fit: emotional comfort, communication pacing, and shared life values mapped from your birth charts.',
    screen: '/aura/app_screens/screen-2.webp',
    alt: 'Vedic Natal Kundli Synastry Chart on Aura',
    featureHighlight: {
      label: 'Deep Cosmic Harmony',
      text: 'Water meets Earth for natural emotional warmth and mutual grounding.',
    },
    actionLabel: 'Explore Compatibility',
  },
  {
    id: 'exchange',
    num: '04',
    category: 'Real Conversation',
    tagline: 'Skip the awkward small talk.',
    title: 'Conversations that actually lead somewhere.',
    description: 
      'Say goodbye to dead-end “hey” messages. Aura gives you natural conversation openers rooted in shared interests, mutual quirks, and complementary astrological placements.',
    screen: '/aura/app_screens/screen-4.webp',
    alt: 'Aura In-App Private Chat with Astrological Icebreaker',
    featureHighlight: {
      label: 'Thoughtful Icebreakers',
      text: 'Start with shared curiosities, not awkward weather talk.',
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
            <span>The Product Experience</span>
          </div>

          <h2 className="delmont-product-story-title">
            The Anatomy of a <em>Meaningful Connection</em>
          </h2>

          <p className="delmont-product-story-subtitle">
            See how Aura transforms individual expressions, prompt reflections, and astrological rhythm 
            into conversations with genuine depth.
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
                Step {current.num} of 04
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
                {activeStep === 1 && <Heart size={18} style={{ color: 'var(--delmont-gold)' }} />}
                {activeStep === 2 && <Compass size={18} style={{ color: 'var(--delmont-gold)' }} />}
                {activeStep === 3 && <MessageSquare size={18} style={{ color: 'var(--delmont-gold)' }} />}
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

          {/* Right Column: Living Smartphone Centerpiece */}
          <div className="delmont-story-device-col">
            <div className="delmont-story-device-stage">
              <div className="delmont-story-device-glow" />

              {/* Dynamic Lens Overlay Callout */}
              <div className={`delmont-story-callout is-floating-lens step-${activeStep}`}>
                <div className="delmont-callout-header">
                  <span className="delmont-callout-tag">Aura Interaction</span>
                </div>
                <div className="delmont-callout-title">{current.featureHighlight.label}</div>
                <div className="delmont-callout-sub">{current.tagline}</div>
              </div>

              {/* Realistic Smartphone Frame */}
              <div className="delmont-story-phone-chassis" ref={deviceRef}>
                <div className="delmont-phone-island" />
                <div className="delmont-phone-screen-container">
                  <img
                    key={current.id}
                    src={current.screen}
                    alt={current.alt}
                    className="delmont-story-phone-image"
                    loading="lazy"
                  />
                  <div className="delmont-phone-glass-sheen" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
