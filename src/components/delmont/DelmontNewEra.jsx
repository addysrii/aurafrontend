import React, { useState, useEffect, useRef, useCallback } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const SCROLL_ACTS = [
  {
    act: '01',
    phase: 'Curiosity',
    headline: 'Swipe with curiosity.',
    subtext: 'A real, unhurried portrait. No endless swiping on superficial facades. Just authentic people who truly align with your energy.',
    image: '/aura/app_screens/real_profile_bar.webp',
    imageAlt: 'Aura profile discovery showing authentic profile card and swipe buttons',
    highlightTag: 'Swipe With Curiosity',
    highlightDetail: 'Authentic Profile',
  },
  {
    act: '02',
    phase: 'Compatibility',
    headline: 'Your birth chart. Your compatibility.',
    subtext: 'Aura uses astrological insights to help you understand potential harmony — exploring love, communication, emotional depth, and long-term potential before you take the next step.',
    image: '/aura/app_screens/real_birthchart_signs.webp',
    imageAlt: 'Aura Vedic astrology birth chart showing 4 Core Signs and Life Houses',
    highlightTag: 'Vedic Astrology',
    highlightDetail: '4 Core Signs & Kundli',
  },
  {
    act: '03',
    phase: 'Intention',
    headline: 'Connect with intention.',
    subtext: 'Dating shouldn’t be about collecting matches. It should be about finding the right people to connect with — explore 36 Guna Ashtakoot Milan, planetary dynamics, and numerological balance.',
    image: '/aura/app_screens/real_synastry_veronica.webp',
    imageAlt: 'Aura Cosmic Synastry report showing 36 Guna Milan and planetary harmony',
    highlightTag: '36 Guna Milan',
    highlightDetail: 'Cosmic Synastry',
  },
  {
    act: '04',
    phase: 'Love with Aura',
    headline: 'Where compatibility meets the cosmos.',
    subtext: 'Aura brings together technology, astrology, and human connection to create a dating experience that feels personal, meaningful, and grounded in something real.',
    image: '/aura/app_screens/real_chat_veronica.webp',
    imageAlt: 'Aura in-app chat with Veronica showing aligned celestial connection',
    highlightTag: 'Cosmic Connection',
    highlightDetail: 'Stars Truly Aligned',
  },
];

export default function DelmontNewEra() {
  const [activeAct, setActiveAct] = useState(0);
  const sectionRef = useRef(null);
  const cardRef = useRef(null);
  const activeCardRef = useRef(null);
  const imgRef = useRef(null);
  const isFirstRender = useRef(true);

  const changeAct = useCallback((nextIdx) => {
    setActiveAct((prev) => (prev === nextIdx ? prev : nextIdx));
  }, []);

  // Razor-sharp crossfade without subpixel transform blur
  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }
    if (activeCardRef.current) {
      gsap.fromTo(
        activeCardRef.current,
        { opacity: 0.4 },
        { opacity: 1, duration: 0.28, ease: 'power2.out', clearProps: 'all' }
      );
    }
    if (imgRef.current) {
      gsap.fromTo(
        imgRef.current,
        { opacity: 0.5, scale: 0.98 },
        { opacity: 1, scale: 1, duration: 0.32, ease: 'power2.out', clearProps: 'all' }
      );
    }
  }, [activeAct]);

  // Entrance reveal on scroll with clearProps to keep text 100% crisp
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from('.delmont-cinematic-copy-col', {
        y: 24,
        opacity: 0,
        duration: 0.8,
        ease: 'power3.out',
        clearProps: 'all',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 80%',
          once: true,
        },
      });

      if (cardRef.current) {
        gsap.from(cardRef.current, {
          y: 24,
          opacity: 0,
          duration: 0.9,
          delay: 0.12,
          ease: 'power3.out',
          clearProps: 'all',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 80%',
            once: true,
          },
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const current = SCROLL_ACTS[activeAct];
  const nextIdx = (activeAct + 1) % SCROLL_ACTS.length;
  const prevIdx = (activeAct + 2) % SCROLL_ACTS.length;

  return (
    <section className="delmont-cinematic-scroll-section" id="story-experience" ref={sectionRef}>
      <div className="delmont-cinematic-backdrop-glow" />

      <div className="delmont-container">
        <div className="delmont-cinematic-grid">
          {/* LEFT: PROGRESSIVE NARRATIVE STORYTELLING */}
          <div className="delmont-cinematic-copy-col">
            <div className="delmont-hero-pill" style={{ marginBottom: '16px' }}>
              <span className="delmont-hero-pill-dot" />
              <span>A New Era of Dating</span>
            </div>

            <h2 className="delmont-cinematic-headline">
              Dating meets <em>astrology.</em>
            </h2>

            <p className="delmont-cinematic-subtext">
              Aura brings together technology, astrology, and human connection to create a dating experience that feels more personal and intentional.
            </p>

            {/* Progress Stepper Bar */}
            <div className="delmont-cinematic-act-pills">
              {SCROLL_ACTS.map((act, idx) => (
                <button
                  key={act.act}
                  type="button"
                  className={`delmont-act-pill-btn ${activeAct === idx ? 'is-active' : ''}`}
                  onClick={() => changeAct(idx)}
                >
                  <span className="delmont-act-pill-num">{act.act}</span>
                  <span className="delmont-act-pill-label">{act.phase}</span>
                </button>
              ))}
            </div>

            {/* Crisp Active Act Card */}
            <div className="delmont-cinematic-active-act-card" ref={activeCardRef}>
              <div className="delmont-act-phase-tag">
                {current.act} · {current.phase}
              </div>
              <h3 className="delmont-act-headline">
                {current.headline}
              </h3>
              <p className="delmont-act-subtext">
                {current.subtext}
              </p>
            </div>

            {/* Concluding Manifesto Lockup */}
            <div className="delmont-cinematic-manifesto-box">
              <p className="delmont-cinematic-quote">
                “Swipe with curiosity. Connect with intention. Love with Aura.”
              </p>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginTop: '14px' }}>
                <img 
                  src="/aura/aura-dating-logo-dark.webp" 
                  alt="Aura Dating Logo" 
                  className="delmont-manifesto-logo"
                  style={{ height: '30px', width: 'auto', objectFit: 'contain' }}
                />
                <span style={{ fontSize: '0.84rem', color: 'var(--delmont-cream-muted)', letterSpacing: '0.06em' }}>
                  Aura Dating · Your cosmic dating companion
                </span>
              </div>
            </div>
          </div>

          {/* RIGHT: TINDER & HINGE STYLE CARD DECK STAGE */}
          <div className="delmont-cinematic-visual-col">
            <div className="delmont-card-deck-stage" ref={cardRef}>
              <div className="delmont-card-deck-glow" />

              {/* Ghost Card Back (Deepest Layer, subtle tilt) */}
              <div className="delmont-deck-card is-ghost-back" aria-hidden="true">
                <img 
                  src={SCROLL_ACTS[prevIdx].image} 
                  alt="" 
                  className="delmont-deck-img" 
                />
              </div>

              {/* Ghost Card Mid (Middle Layer, tilted offset) */}
              <div className="delmont-deck-card is-ghost-mid" aria-hidden="true">
                <img 
                  src={SCROLL_ACTS[nextIdx].image} 
                  alt="" 
                  className="delmont-deck-img" 
                />
              </div>

              {/* Active Top Card (Frameless & Tactile) */}
              <div className="delmont-deck-card is-active-card">
                <img 
                  ref={imgRef}
                  key={current.act}
                  src={current.image} 
                  alt={current.imageAlt}
                  className="delmont-deck-img"
                  loading="lazy"
                />
                <div className="delmont-deck-floating-badge">
                  <span className="delmont-deck-badge-dot">✦</span>
                  <span className="delmont-deck-badge-text">{current.highlightTag} · {current.highlightDetail}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
