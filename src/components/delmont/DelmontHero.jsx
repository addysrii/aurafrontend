import React, { useEffect, useRef } from 'react';
import { ArrowRight, Heart, Sparkles } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function DelmontHero({ onApplyClick }) {
  const heroRef = useRef(null);
  const headlineRef = useRef(null);
  const leadRef = useRef(null);
  const ctaRef = useRef(null);
  const cardStageRef = useRef(null);
  const badgeTopRef = useRef(null);
  const badgeBottomRef = useRef(null);

  // Layered scroll + mouse parallax for floating hero photos & ambient glow
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion || !heroRef.current) return;

    const ctx = gsap.context(() => {
      const layers = gsap.utils.toArray('.aura-hero-float');

      // Scroll parallax: each photo drifts at its own speed
      layers.forEach((el, idx) => {
        const depth = parseFloat(el.dataset.depth || '0.5');

        // Always-on gentle floating so the hero never sits still
        const img = el.querySelector('img');
        if (img) {
          gsap.to(img, {
            y: idx % 2 === 0 ? -14 : 14,
            rotate: idx % 2 === 0 ? 2.5 : -2.5,
            duration: 3.2 + idx * 0.7,
            repeat: -1,
            yoyo: true,
            ease: 'sine.inOut',
            delay: idx * 0.4,
          });
        }
        gsap.to(el, {
          y: -160 * depth,
          rotate: (depth > 0.7 ? 1 : -1) * 4,
          ease: 'none',
          scrollTrigger: {
            trigger: heroRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        });
      });

      gsap.to('.delmont-hero-ambient-glow', {
        y: 140,
        ease: 'none',
        scrollTrigger: {
          trigger: heroRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      });

      // Mouse parallax (fine pointers only)
      if (window.matchMedia('(pointer: fine)').matches) {
        const movers = layers.map((el) => {
          const inner = el.querySelector('.aura-hero-float-inner');
          return {
            depth: parseFloat(el.dataset.depth || '0.5'),
            qx: gsap.quickTo(inner, 'x', { duration: 0.9, ease: 'power3.out' }),
            qy: gsap.quickTo(inner, 'y', { duration: 0.9, ease: 'power3.out' }),
          };
        });

        const onMove = (e) => {
          const nx = e.clientX / window.innerWidth - 0.5;
          const ny = e.clientY / window.innerHeight - 0.5;
          movers.forEach((m) => {
            m.qx(nx * 46 * m.depth);
            m.qy(ny * 34 * m.depth);
          });
        };
        const section = heroRef.current;
        section.addEventListener('mousemove', onMove);
        return () => section.removeEventListener('mousemove', onMove);
      }
    }, heroRef);

    return () => ctx.revert();
  }, []);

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
            <div 
              className="delmont-hero-eyebrow-pill" 
              style={{ 
                display: 'inline-flex', 
                alignItems: 'center', 
                gap: '8px', 
                padding: '6px 14px', 
                borderRadius: '9999px', 
                background: 'rgba(225, 113, 86, 0.08)', 
                border: '1px solid rgba(225, 113, 86, 0.22)', 
                fontSize: '0.8rem', 
                fontWeight: 600, 
                color: '#E17156', 
                marginBottom: '18px', 
                letterSpacing: '0.04em', 
                textTransform: 'uppercase' 
              }}
            >
              <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#E17156' }} />
              <span>The Astrology Dating App &amp; Cosmic Dating Companion</span>
            </div>

            <h1 className="delmont-detail-hero-title" ref={headlineRef}>
              <span className="hero-headline-line">Find Love Written</span>
              <span className="hero-headline-line">
                in the <em>Stars.</em>
              </span>
            </h1>

            <p className="delmont-detail-hero-lead" ref={leadRef}>
              Aura is the premier astrology dating app and cosmic dating companion — bringing celestial synastry, birth chart compatibility, and modern romance together so you can discover people who truly align with your energy.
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

              {/* Layered parallax photos (different depth speeds) */}
              <div className="aura-hero-float is-photo-a" data-depth="0.9" aria-hidden="true">
                <div className="aura-hero-float-inner">
                  <img src="/aura/real-3.webp" alt="" loading="eager" />
                </div>
              </div>
              <div className="aura-hero-float is-photo-b" data-depth="0.55" aria-hidden="true">
                <div className="aura-hero-float-inner">
                  <img src="/aura/real-4.webp" alt="" loading="eager" />
                </div>
              </div>
              <div className="aura-hero-float is-photo-c" data-depth="1.25" aria-hidden="true">
                <div className="aura-hero-float-inner">
                  <img src="/aura/real-2.webp" alt="" loading="eager" />
                </div>
              </div>

              {/* Tactile Ghost Back Card for Realistic Deck Depth */}
              <div className="delmont-hero-ghost-card" aria-hidden="true" />

              {/* Main Interactive Card: Perfectly Overlapping Layers */}
              <div className="delmont-hero-interactive-card" title="Hover to explore Cosmic Synastry & Compatibility">
                {/* 1. Default Image: Authentic Profile Discovery Card */}
                <div className="delmont-hero-card-layer is-front-layer">
                  <img 
                    src="/aura/app_screens/real_profile_bar.webp" 
                    alt="Aura Real In-App Profile Card" 
                    className="delmont-hero-card-img"
                    loading="eager"
                  />
                </div>

                {/* 2. Hover Image: Cosmic Synastry & Compatibility Report (Exact 1:1 Overlap) */}
                <div className="delmont-hero-card-layer is-hover-layer">
                  <img 
                    src="/aura/app_screens/real_synastry_veronica.webp" 
                    alt="Aura Cosmic Synastry and 83% Compatibility Report" 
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
                <span className="pill-text-default">Pisces Sun · Sagittarius Moon</span>
                <span className="pill-text-hover">Cosmic Chemistry · High Harmony</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
