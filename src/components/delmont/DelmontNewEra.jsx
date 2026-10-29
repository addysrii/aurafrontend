import React, { useState, useEffect, useRef, useCallback } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const SCROLL_ACTS = [
  {
    act: '01',
    phase: 'The Expression',
    headline: 'It begins with an honest presence.',
    subtext: 'A real, unhurried portrait. No heavy filters or curated personas. Just someone smiling the way they actually do on a Saturday morning.',
    image: '/aura/app_screens/screen-3.webp',
    imageAlt: 'Anika’s candid discovery portrait on Aura',
    highlightTag: 'Authentic Portrait',
    highlightDetail: 'Selfie-Verified Member',
  },
  {
    act: '02',
    phase: 'The Detail',
    headline: 'Revealed through a quiet thought.',
    subtext: 'You don’t swipe blindly on a photograph. You connect with a personal habit: “Comfortable silence over morning espresso.” A single sentence that reveals their rhythm of life.',
    image: '/aura/app_screens/screen-3.webp',
    imageAlt: 'Anika’s prompt reflection detail',
    highlightTag: 'Reply to a Detail',
    highlightDetail: '“Comfortable silence over morning espresso”',
  },
  {
    act: '03',
    phase: 'The Harmony',
    headline: 'Grounded in natural chemistry.',
    subtext: 'Why do you feel so strangely at ease around certain people? It’s often how your temperaments align: calm intuitive water meeting steady earth, making vulnerability feel natural.',
    image: '/aura/app_screens/screen-2.webp',
    imageAlt: 'Vedic Kundli Synastry Chart on Aura',
    highlightTag: 'Natural Harmony',
    highlightDetail: 'Pisces Moon × Taurus Sun',
  },
  {
    act: '04',
    phase: 'The Connection',
    headline: 'Every detail is a chance to connect.',
    subtext: 'No awkward one-word greetings that fade away. You already have real things to talk about—shared curiosities, mutual quirks, and an honest spark.',
    image: '/aura/app_screens/screen-4.webp',
    imageAlt: 'Private Chat Dialogue with Astrological Icebreaker',
    highlightTag: 'First Conversation',
    highlightDetail: 'Warm & Private',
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
              <div className="delmont-hero-pill" style={{ marginBottom: '22px' }}>
                <span className="delmont-hero-pill-dot" />
                <span>Act {current.act} · {current.phase}</span>
              </div>

              <h2 className="delmont-cinematic-headline">
                {current.headline}
              </h2>

              <p className="delmont-cinematic-subtext">
                {current.subtext}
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
                    <span>{act.act}</span>
                    <span className="delmont-act-pill-label">{act.phase}</span>
                  </button>
                ))}
              </div>

              {/* Concluding Manifesto Lockup on Final Act */}
              {activeAct === 3 && (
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
                      Your cosmic dating companion
                    </span>
                  </div>
                </div>
              )}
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
