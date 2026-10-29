import React, { useEffect, useRef } from 'react';
import { ArrowRight, Heart, CheckCircle2, Coffee, MessageSquareHeart } from 'lucide-react';
import gsap from 'gsap';

export default function DelmontHero({ onApplyClick }) {
  const heroRef = useRef(null);
  const eyebrowRef = useRef(null);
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

      // 1. Eyebrow badge
      tl.from(eyebrowRef.current, {
        y: -15,
        opacity: 0,
        duration: 0.7,
      });

      // 2. Editorial headline line reveal
      tl.from(
        headlineRef.current ? headlineRef.current.querySelectorAll('.hero-headline-line') : [],
        {
          y: 40,
          opacity: 0,
          duration: 0.9,
          stagger: 0.12,
        },
        '-=0.4'
      );

      // 3. Narrative lead & CTA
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
            <div className="delmont-hero-pill" ref={eyebrowRef} style={{ marginBottom: '22px' }}>
              <span className="delmont-hero-pill-dot" />
              <span>Aura Dating · Your Cosmic Dating Companion</span>
            </div>

            <h1 className="delmont-detail-hero-title" ref={headlineRef}>
              <span className="hero-headline-line">Attraction starts</span>
              <span className="hero-headline-line">
                with a <em>detail.</em>
              </span>
            </h1>

            <p className="delmont-detail-hero-lead" ref={leadRef}>
              A person is never just a photograph or a sun sign. Aura reveals the expressions, 
              quiet reflections, Sunday rituals, and astrological rhythms where real chemistry begins.
            </p>

            <div className="delmont-detail-hero-actions" ref={ctaRef}>
              <button 
                type="button" 
                className="delmont-btn delmont-btn-primary"
                onClick={onApplyClick}
              >
                <span>Find Your Person</span>
                <ArrowRight size={17} />
              </button>

              <a 
                href="#how-it-works" 
                className="delmont-detail-secondary-link"
              >
                <span>See how it works</span>
                <span className="delmont-link-arrow">↓</span>
              </a>
            </div>

            {/* Editorial Metadata Strip */}
            <div className="delmont-detail-trust-strip">
              <div className="delmont-detail-trust-item">
                <span className="delmont-trust-bullet">✦</span>
                <span>Handpicked Daily Matches</span>
              </div>
              <span className="delmont-trust-separator">·</span>
              <div className="delmont-detail-trust-item">
                <span className="delmont-trust-bullet">✦</span>
                <span>Replies to Real Stories</span>
              </div>
              <span className="delmont-trust-separator">·</span>
              <div className="delmont-detail-trust-item">
                <span className="delmont-trust-bullet">✦</span>
                <span>Compatibility With Depth</span>
              </div>
            </div>
          </div>

          {/* RIGHT: THE ART-DIRECTED PROFILE DETAIL MOSAIC */}
          <div className="delmont-detail-hero-visual" ref={mosaicRef}>
            <div className="delmont-profile-mosaic-stage">
              {/* Central Art-Directed Portrait Window */}
              <div className="delmont-mosaic-portrait-window" ref={portraitRef}>
                <img 
                  src="/aura/app_screens/screen-3.webp" 
                  alt="Anika, 29 · Profile Discovery on Aura" 
                  className="delmont-mosaic-profile-img"
                  loading="eager"
                />
                <div className="delmont-mosaic-portrait-overlay" />
                <div className="delmont-mosaic-subject-tag">
                  <div className="delmont-subject-badge">
                    <CheckCircle2 size={13} style={{ color: 'var(--delmont-gold)' }} />
                    <span>Anika, 29 · San Francisco</span>
                  </div>
                  <span className="delmont-subject-role">Specialty Coffee Roaster</span>
                </div>
              </div>

              {/* Fragment 1: The Prompt Detail (Top Left) */}
              <div className="delmont-mosaic-fragment is-prompt" ref={promptFragRef}>
                <div className="delmont-fragment-header">
                  <span className="delmont-fragment-label">Anika’s Prompt</span>
                  <div className="delmont-fragment-heart-btn" title="Like this specific detail">
                    <Heart size={14} style={{ color: 'var(--delmont-gold)' }} />
                  </div>
                </div>
                <p className="delmont-fragment-quote">
                  “Hallmark of a great connection: Comfortable silence over morning espresso.”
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
                  Moon in Pisces · Intuitive Water
                </div>
                <p className="delmont-fragment-subtext">
                  Emotional safety, quiet understanding, and unspoken comfort.
                </p>
              </div>

              {/* Fragment 3: The Passion / Habit (Top Right) */}
              <div className="delmont-mosaic-fragment is-interest" ref={interestFragRef}>
                <div className="delmont-fragment-header">
                  <span className="delmont-fragment-label">Quiet Habit</span>
                  <Coffee size={13} style={{ color: 'var(--delmont-gold)' }} />
                </div>
                <p className="delmont-fragment-interest-text">
                  Single-origin pour-overs & Sunday vinyl listening.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
