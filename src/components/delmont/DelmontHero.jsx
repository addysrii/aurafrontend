import React, { useEffect, useRef } from 'react';
import { ArrowRight, Heart, Sparkles } from 'lucide-react';
import gsap from 'gsap';

export default function DelmontHero({ onApplyClick }) {
  const heroRef = useRef(null);
  const headlineRef = useRef(null);
  const leadRef = useRef(null);
  const ctaRef = useRef(null);
  const cardStageRef = useRef(null);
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

      // 3. Card Stage entrance (Smooth rise & fade-in)
      if (cardStageRef.current) {
        tl.from(
          cardStageRef.current,
          {
            y: 35,
            opacity: 0,
            duration: 1.0,
            ease: 'power2.out',
            clearProps: 'all',
          },
          '-=0.6'
        );
      }

      // 4. Floating pill badges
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

          {/* RIGHT: SEAMLESS INTERACTIVE HOVER HERO CARD */}
          <div className="delmont-detail-hero-visual">
            <div className="delmont-hero-card-stage" ref={cardStageRef}>
              <div className="delmont-hero-stage-glow" />

              {/* Tactile Ghost Back Card for Realistic Deck Depth */}
              <div className="delmont-hero-ghost-card" aria-hidden="true" />

              {/* Main Interactive Card: Perfectly Overlapping Layers */}
              <div className="delmont-hero-interactive-card" title="Hover to view Vedic Astrology Birth Chart">
                {/* 1. Default Image: Authentic Profile & Energy Alignment */}
                <div className="delmont-hero-card-layer is-front-layer">
                  <img 
                    src="/aura/app_screens/real_prompt_energy.webp" 
                    alt="Aura Real In-App Profile & Intentional Prompt" 
                    className="delmont-hero-card-img"
                    loading="eager"
                  />
                </div>

                {/* 2. Hover Image: Vedic Astrology Birth Chart & Janma Kundli (Exact 1:1 Overlap) */}
                <div className="delmont-hero-card-layer is-hover-layer">
                  <img 
                    src="/aura/app_screens/real_birthchart_signs.webp" 
                    alt="Aura Vedic Astrology Birth Chart showing 4 Core Signs and Janma Kundli" 
                    className="delmont-hero-card-img"
                    loading="eager"
                  />
                </div>
              </div>

              {/* Floating Pill Badge 1: Top Right */}
              <div className="delmont-hero-floating-pill is-top-right" ref={badgeTopRef}>
                <Heart size={14} style={{ color: 'var(--delmont-gold)', fill: 'rgba(200, 157, 94, 0.25)' }} />
                <span className="pill-text-default">Verified Match · 83% Synergy</span>
                <span className="pill-text-hover">Cosmic Synastry Aligned</span>
              </div>

              {/* Floating Pill Badge 2: Bottom Left */}
              <div className="delmont-hero-floating-pill is-bottom-left" ref={badgeBottomRef}>
                <Sparkles size={14} style={{ color: 'var(--delmont-gold)' }} />
                <span className="pill-text-default">Pisces Vedic Sun · Sagittarius Moon</span>
                <span className="pill-text-hover">Janma Kundli · 4 Core Signs</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
