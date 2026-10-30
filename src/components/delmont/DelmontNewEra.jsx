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
    image: '/aura/app_screens/screen-3.webp',
    imageAlt: 'Aura profile discovery screen showing Anika, 29',
    highlightTag: 'Authentic Discovery',
    highlightDetail: 'Anika, 29 · 83% Match',
  },
  {
    act: '02',
    phase: 'Compatibility',
    headline: 'Your birth chart. Your compatibility.',
    subtext: 'Aura uses astrological insights to help you understand potential harmony — exploring love, communication, emotional depth, and long-term potential before you take the next step.',
    image: '/aura/app_screens/screen-2.webp',
    imageAlt: 'Aura Vedic astrology birth chart and synastry screen',
    highlightTag: 'Cosmic Harmony',
    highlightDetail: 'Vedic Janma Kundali',
  },
  {
    act: '03',
    phase: 'Intention',
    headline: 'Connect with intention.',
    subtext: 'Dating shouldn’t be about collecting matches. It should be about finding the right people to connect with — skip generic openers with thoughtful synastry intuition and real conversation.',
    image: '/aura/app_screens/screen-4.webp',
    imageAlt: 'Aura in-app chat with thoughtful cosmic openers',
    highlightTag: 'Connect With Intention',
    highlightDetail: 'Thoughtful Cosmic Openers',
  },
  {
    act: '04',
    phase: 'Love with Aura',
    headline: 'Where compatibility meets the cosmos.',
    subtext: 'Aura brings together technology, astrology, and human connection to create a dating experience that feels personal, meaningful, and grounded in something real.',
    image: '/aura/app_screens/screen-1.webp',
    imageAlt: 'Aura Cosmic Dating - Dating with a higher perspective',
    highlightTag: 'Love with Aura',
    highlightDetail: 'A Higher Perspective',
  },
];

export default function DelmontNewEra() {
  const [activeAct, setActiveAct] = useState(0);
  const sectionRef = useRef(null);
  const cardRef = useRef(null);
  const copyRef = useRef(null);
  const imgRef = useRef(null);
  const isFirstRender = useRef(true);

  const changeAct = useCallback((nextIdx) => {
    setActiveAct((prev) => (prev === nextIdx ? prev : nextIdx));
  }, []);

  // Subtle crossfade and scale when act changes
  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }
    const copyEl = copyRef.current;
    const imgEl = imgRef.current;
    if (copyEl) {
      gsap.fromTo(copyEl,
        { opacity: 0.3, y: 10 },
        { opacity: 1, y: 0, duration: 0.35, ease: 'power2.out' }
      );
    }
    if (imgEl) {
      gsap.fromTo(imgEl,
        { opacity: 0.3, scale: 0.98 },
        { opacity: 1, scale: 1, duration: 0.4, ease: 'power2.out' }
      );
    }
  }, [activeAct]);

  // Entrance reveal on scroll
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from(copyRef.current, {
        y: 40,
        opacity: 0,
        duration: 0.9,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 80%',
          once: true,
        },
      });

      if (cardRef.current) {
        gsap.from(cardRef.current, {
          y: 40,
          opacity: 0,
          duration: 1.0,
          delay: 0.15,
          ease: 'power3.out',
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

  return (
    <section className="delmont-cinematic-scroll-section" id="story-experience" ref={sectionRef}>
        <div className="delmont-cinematic-backdrop-glow" />

        <div className="delmont-container">
          <div className="delmont-cinematic-grid">
            {/* LEFT: PROGRESSIVE NARRATIVE STORYTELLING */}
            <div className="delmont-cinematic-copy-col" ref={copyRef}>
              <div className="delmont-hero-pill" style={{ marginBottom: '16px' }}>
                <span className="delmont-hero-pill-dot" />
                <span>A New Era of Dating</span>
              </div>

              <h2 className="delmont-cinematic-headline" style={{ marginBottom: '12px' }}>
                Dating meets <em>astrology.</em>
              </h2>

              <p className="delmont-cinematic-subtext" style={{ marginBottom: '24px' }}>
                Aura brings together technology, astrology, and human connection to create a dating experience that feels more personal and intentional.
              </p>

              {/* Progress Stepper Bar */}
              <div className="delmont-cinematic-act-pills" style={{ marginBottom: '24px' }}>
                {SCROLL_ACTS.map((act, idx) => (
                  <button
                    key={act.act}
                    type="button"
                    className={`delmont-act-pill-btn ${activeAct === idx ? 'is-active' : ''}`}
                    onClick={() => changeAct(idx)}
                  >
                    <span>{act.act}</span>
                    <span className="delmont-act-pill-label">{act.phase}</span>
                  </button>
                ))}
              </div>

              <div className="delmont-cinematic-active-act-card" style={{
                padding: '24px',
                borderRadius: '16px',
                background: 'var(--delmont-glass-bg)',
                border: '1px solid var(--delmont-border-color)',
                marginBottom: '20px'
              }}>
                <div style={{ fontSize: '0.82rem', letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--delmont-gold-rich)', marginBottom: '8px' }}>
                  {current.act} · {current.phase}
                </div>
                <h3 style={{ fontFamily: 'var(--delmont-font-serif)', fontSize: '1.45rem', color: 'var(--delmont-cream)', marginBottom: '10px' }}>
                  {current.headline}
                </h3>
                <p style={{ color: 'var(--delmont-cream-muted)', fontSize: '0.96rem', lineHeight: '1.6', margin: 0 }}>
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
                    src="/aura/aura-cosmic-logo.webp" 
                    alt="Aura Logo" 
                    style={{ height: '32px', width: 'auto', borderRadius: '8px' }}
                  />
                  <span style={{ fontSize: '0.84rem', color: 'var(--delmont-cream-muted)', letterSpacing: '0.06em' }}>
                    Aura Dating · Your cosmic dating companion
                  </span>
                </div>
              </div>
            </div>

            {/* RIGHT: CINEMATIC REVELATION DEVICE CANVAS */}
            <div className="delmont-cinematic-visual-col">
              <div className="delmont-cinematic-stage-wrap" ref={cardRef}>
                {/* Dynamic Floating Telemetry Tag */}
                <div className="delmont-cinematic-telemetry-pill">
                  <span className="delmont-telemetry-tag">{current.highlightTag}</span>
                  <span className="delmont-telemetry-detail">{current.highlightDetail}</span>
                </div>

                {/* Titanium Phone Screen Container */}
                <div className="delmont-cinematic-phone-chassis">
                  <div className="delmont-phone-island" />
                  <div className="delmont-phone-screen-container">
                    <img 
                      ref={imgRef}
                      key={current.act}
                      src={current.image} 
                      alt={current.imageAlt}
                      className="delmont-cinematic-screen-img"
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
