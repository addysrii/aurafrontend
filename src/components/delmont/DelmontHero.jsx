import React, { useEffect, useRef } from 'react';
import { ArrowRight, Heart, CheckCircle2, Coffee, MessageSquareHeart } from 'lucide-react';
import gsap from 'gsap';

export default function DelmontHero({ onApplyClick }) {
  const heroRef = useRef(null);
  const headlineRef = useRef(null);
  const leadRef = useRef(null);
  const ctaRef = useRef(null);
  const mosaicRef = useRef(null);
  const portraitRef = useRef(null);
  const promptFragRef = useRef(null);
  const astroFragRef = useRef(null);
  const interestFragRef = useRef(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

      // 1. Editorial headline line reveal
      tl.from(
        headlineRef.current ? headlineRef.current.querySelectorAll('.hero-headline-line') : [],
        {
          y: 40,
          opacity: 0,
          duration: 0.9,
          stagger: 0.12,
        }
      );

      // 2. Narrative lead & CTA
      tl.from(
        [leadRef.current, ctaRef.current],
        {
          y: 20,
          opacity: 0,
          duration: 0.7,
          stagger: 0.1,
        },
        '-=0.5'
      );

      // 4. Portrait anchor scale & reveal
      tl.from(
        portraitRef.current,
        {
          scale: 0.94,
          opacity: 0,
          duration: 1.1,
          ease: 'power2.out',
        },
        '-=0.7'
      );

      // 5. Interconnected profile detail fragments
      tl.from(
        [promptFragRef.current, astroFragRef.current, interestFragRef.current],
        {
          y: 25,
          scale: 0.92,
          opacity: 0,
          duration: 0.8,
          stagger: 0.14,
          ease: 'back.out(1.4)',
        },
        '-=0.6'
      );

      // Continuous subtle out-of-phase floating
      if (promptFragRef.current) {
        gsap.to(promptFragRef.current, {
          y: '-=6',
          duration: 4.0,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
          delay: 1.0,
        });
      }

      if (astroFragRef.current) {
        gsap.to(astroFragRef.current, {
          y: '+=6',
          duration: 4.6,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
          delay: 1.4,
        });
      }
    }, heroRef);

    return () => ctx.revert();
  }, []);

  return (
    <section className="delmont-hero delmont-hero-detail-mosaic" id="top" ref={heroRef}>
      {/* Background Ambient Glow */}
      <div className="delmont-hero-ambient-glow" />

      <div className="delmont-container">
        <div className="delmont-detail-hero-grid">
          {/* LEFT: EDITORIAL TYPOGRAPHY & MANIFESTO */}
          <div className="delmont-detail-hero-copy">
            <h1 className="delmont-detail-hero-title" ref={headlineRef}>
              <span className="hero-headline-line">Find Love Written</span>
              <span className="hero-headline-line">
                in the <em>Stars.</em>
              </span>
            </h1>

            <p className="delmont-detail-hero-lead" ref={leadRef}>
              Aura Dating brings astrology and modern dating together — so you can discover people who truly align with your energy.
            </p>

            <div className="delmont-detail-hero-actions" ref={ctaRef}>
              <button 
                type="button" 
                className="delmont-btn delmont-btn-primary"
                onClick={onApplyClick}
              >
                <span>Join the Waitlist</span>
                <ArrowRight size={17} />
              </button>

              <a 
                href="#how-it-works" 
                className="delmont-detail-secondary-link"
              >
                <span>How It Works</span>
                <span className="delmont-link-arrow">↓</span>
              </a>
            </div>

            {/* Editorial Metadata Strip */}
            <div className="delmont-detail-trust-strip">
              <div className="delmont-detail-trust-item">
                <span className="delmont-trust-bullet">✦</span>
                <span>Astrological Insights</span>
              </div>
              <div className="delmont-detail-trust-item">
                <span className="delmont-trust-bullet">✦</span>
                <span>Meaningful Connections</span>
              </div>
              <div className="delmont-detail-trust-item">
                <span className="delmont-trust-bullet">✦</span>
                <span>Match Your Energy</span>
              </div>
            </div>
          </div>

          {/* RIGHT: THE ART-DIRECTED PROFILE DETAIL MOSAIC */}
          <div className="delmont-detail-hero-visual" ref={mosaicRef}>
            <div className="delmont-profile-mosaic-stage">
              {/* Central Art-Directed Portrait Window */}
              <div className="delmont-mosaic-portrait-window" ref={portraitRef}>
                <img 
                  src="/aura/app_screens/real_prompt_energy.webp" 
                  alt="Aura Real In-App Profile & Intentional Prompt" 
                  className="delmont-mosaic-profile-img"
                  loading="eager"
                />
                <div className="delmont-mosaic-portrait-overlay" />
                <div className="delmont-mosaic-subject-tag">
                  <div className="delmont-subject-badge">
                    <CheckCircle2 size={13} style={{ color: 'var(--delmont-gold)' }} />
                    <span>Brand Strategist &amp; Stylist</span>
                  </div>
                  <span className="delmont-subject-role">Lady Shri Ram College · Long-term relationship</span>
                </div>
              </div>

              {/* Fragment 1: The Prompt Detail (Top Left) */}
              <div className="delmont-mosaic-fragment is-prompt" ref={promptFragRef}>
                <div className="delmont-fragment-header">
                  <span className="delmont-fragment-label">Aura Prompt</span>
                  <div className="delmont-fragment-heart-btn" title="Like this specific detail">
                    <Heart size={14} style={{ color: 'var(--delmont-gold)' }} />
                  </div>
                </div>
                <p className="delmont-fragment-quote">
                  “The hallmark of a good relationship is... Finding someone who truly matches your energy, sharing comfortable silences, and connecting with intention.”
                </p>
                <div className="delmont-fragment-footnote">
                  <MessageSquareHeart size={12} style={{ color: 'var(--delmont-gold)' }} />
                  <span>Reply to this thought</span>
                </div>
              </div>

              {/* Fragment 2: Astrological Temperament (Bottom Left) */}
              <div className="delmont-mosaic-fragment is-astrology" ref={astroFragRef}>
                <div className="delmont-fragment-header">
                  <span className="delmont-fragment-label">Cosmic Harmony</span>
                  <span className="delmont-fragment-pill">Natural Fit</span>
                </div>
                <div className="delmont-fragment-title">
                  Pisces Vedic Sun · Sagittarius Moon
                </div>
                <p className="delmont-fragment-subtext">
                  Emotional depth, comfortable silence, and unspoken alignment.
                </p>
              </div>

              {/* Fragment 3: The Passion / Habit (Top Right) */}
              <div className="delmont-mosaic-fragment is-interest" ref={interestFragRef}>
                <div className="delmont-fragment-header">
                  <span className="delmont-fragment-label">Lifestyle Alignment</span>
                  <Coffee size={13} style={{ color: 'var(--delmont-gold)' }} />
                </div>
                <p className="delmont-fragment-interest-text">
                  Curated vinyl listening, bespoke styling &amp; intentional dates.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
