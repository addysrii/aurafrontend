import React, { useEffect, useRef } from 'react';
import { ArrowRight, Heart, Sparkles } from 'lucide-react';
import gsap from 'gsap';

export default function DelmontHero({ onApplyClick }) {
  const heroRef = useRef(null);
  const headlineRef = useRef(null);
  const leadRef = useRef(null);
  const ctaRef = useRef(null);
  const cardStageRef = useRef(null);
  const frontCardRef = useRef(null);
  const backCardRef = useRef(null);
  const badgeTopRef = useRef(null);
  const badgeBottomRef = useRef(null);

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

      // 3. Back Card (Vedic Astrology Kundli) tilt reveal
      if (backCardRef.current) {
        tl.from(
          backCardRef.current,
          {
            x: 20,
            y: 30,
            opacity: 0,
            rotation: 0,
            duration: 1.0,
            ease: 'power2.out',
          },
          '-=0.7'
        );
      }

      // 4. Front Card (Authentic Profile & Energy Prompt) reveal
      if (frontCardRef.current) {
        tl.from(
          frontCardRef.current,
          {
            y: 40,
            scale: 0.94,
            opacity: 0,
            duration: 1.1,
            ease: 'power2.out',
          },
          '-=0.8'
        );
      }

      // 5. Floating pill badges
      if (badgeTopRef.current && badgeBottomRef.current) {
        tl.from(
          [badgeTopRef.current, badgeBottomRef.current],
          {
            y: 18,
            scale: 0.88,
            opacity: 0,
            duration: 0.7,
            stagger: 0.15,
            ease: 'back.out(1.5)',
          },
          '-=0.5'
        );

        // Subtle floating animations for the badges
        gsap.to(badgeTopRef.current, {
          y: '-=6',
          duration: 3.8,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
          delay: 0.8,
        });

        gsap.to(badgeBottomRef.current, {
          y: '+=6',
          duration: 4.4,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
          delay: 1.2,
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

          {/* RIGHT: BUMBLE / TINDER STYLE DUAL-CARD HERO SHOWCASE */}
          <div className="delmont-detail-hero-visual">
            <div className="delmont-hero-card-stage" ref={cardStageRef}>
              <div className="delmont-hero-stage-glow" />

              {/* Back Card: Vedic Astrology Birth Chart & Kundli (Tilted -8deg) */}
              <div 
                className="delmont-hero-card is-back-chart" 
                ref={backCardRef}
                title="Aura Vedic Birth Chart & Janma Kundli"
              >
                <img 
                  src="/aura/app_screens/real_birthchart_signs.webp" 
                  alt="Aura Vedic Astrology Birth Chart showing 4 Core Signs and Janma Kundli" 
                  className="delmont-hero-card-img"
                  loading="eager"
                />
              </div>

              {/* Front Card: Full Uncropped Profile & Energy Prompt */}
              <div 
                className="delmont-hero-card is-front-profile" 
                ref={frontCardRef}
                title="Aura Authentic Profile Discovery"
              >
                <img 
                  src="/aura/app_screens/real_prompt_energy.webp" 
                  alt="Aura Real In-App Profile & Intentional Prompt" 
                  className="delmont-hero-card-img"
                  loading="eager"
                />
              </div>

              {/* Floating Pill Badge 1: Top Right */}
              <div className="delmont-hero-floating-pill is-top-right" ref={badgeTopRef}>
                <Heart size={14} style={{ color: 'var(--delmont-gold)', fill: 'rgba(200, 157, 94, 0.25)' }} />
                <span>Verified Match · 83% Synergy</span>
              </div>

              {/* Floating Pill Badge 2: Bottom Left */}
              <div className="delmont-hero-floating-pill is-bottom-left" ref={badgeBottomRef}>
                <Sparkles size={14} style={{ color: 'var(--delmont-gold)' }} />
                <span>Pisces Vedic Sun · Sagittarius Moon</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
