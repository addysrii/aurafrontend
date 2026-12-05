import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const ZODIAC_SIGNS = [
  { id: 'aries', name: 'Aries' },
  { id: 'taurus', name: 'Taurus' },
  { id: 'gemini', name: 'Gemini' },
  { id: 'cancer', name: 'Cancer' },
  { id: 'leo', name: 'Leo' },
  { id: 'virgo', name: 'Virgo' },
  { id: 'libra', name: 'Libra' },
  { id: 'scorpio', name: 'Scorpio' },
  { id: 'sagittarius', name: 'Sagittarius' },
  { id: 'capricorn', name: 'Capricorn' },
  { id: 'aquarius', name: 'Aquarius' },
  { id: 'pisces', name: 'Pisces' },
];

function ZodiacGlyphSvg({ sign, size = 15 }) {
  const props = {
    width: size,
    height: size,
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: '1.5',
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
    'aria-hidden': 'true',
  };

  switch (sign) {
    case 'aries':
      return (
        <svg {...props}>
          <path d="M12 20V9" />
          <path d="M12 9C12 5.8 9.6 4 7.2 4C5.2 4 4 5.4 4 7.2C4 8.6 4.8 9.6 6 10" />
          <path d="M12 9C12 5.8 14.4 4 16.8 4C18.8 4 20 5.4 20 7.2C20 8.6 19.2 9.6 18 10" />
        </svg>
      );
    case 'taurus':
      return (
        <svg {...props}>
          <circle cx="12" cy="14.5" r="5" />
          <path d="M6 5.5C6.8 8 9.1 9.5 12 9.5C14.9 9.5 17.2 8 18 5.5" />
        </svg>
      );
    case 'gemini':
      return (
        <svg {...props}>
          <path d="M6 5.5C9.8 7.2 14.2 7.2 18 5.5" />
          <path d="M6 18.5C9.8 16.8 14.2 16.8 18 18.5" />
          <path d="M9.5 6.6V17.4" />
          <path d="M14.5 6.6V17.4" />
        </svg>
      );
    case 'cancer':
      return (
        <svg {...props}>
          <circle cx="8.5" cy="9.5" r="3" />
          <path d="M8.5 6.5C13.5 6.5 17.5 8.5 18.5 11.5" />
          <circle cx="15.5" cy="14.5" r="3" />
          <path d="M15.5 17.5C10.5 17.5 6.5 15.5 5.5 12.5" />
        </svg>
      );
    case 'leo':
      return (
        <svg {...props}>
          <circle cx="8" cy="14.5" r="2.8" />
          <path d="M10.2 12.8C10.8 8.2 12.2 5 15 5C17.6 5 18.8 7.5 17.6 11.5C16.5 15 15.8 17.8 17.8 19C18.8 19.5 19.8 19 20.2 18" />
        </svg>
      );
    case 'virgo':
      return (
        <svg {...props}>
          <path d="M5.5 6.5V16.5" />
          <path d="M5.5 9C5.5 6.8 7 5.5 8.5 5.5C10 5.5 11 6.8 11 9V16.5" />
          <path d="M11 9C11 6.8 12.5 5.5 14 5.5C15.5 5.5 16.5 6.8 16.5 9V16.5C16.5 18.2 17.8 19 19.2 18.5" />
          <path d="M16.5 11.5C18.5 11.5 19.5 13 18.5 15C17.5 16.8 15 18.2 13 19" />
        </svg>
      );
    case 'libra':
      return (
        <svg {...props}>
          <path d="M4.5 18.5H19.5" />
          <path d="M4.5 14.5H8.8C7.6 13.3 7.2 11.5 7.8 9.7C8.5 7.7 10.2 6.5 12 6.5C13.8 6.5 15.5 7.7 16.2 9.7C16.8 11.5 16.4 13.3 15.2 14.5H19.5" />
        </svg>
      );
    case 'scorpio':
      return (
        <svg {...props}>
          <path d="M5 6.5V16.5" />
          <path d="M5 9C5 6.8 6.5 5.5 8 5.5C9.5 5.5 10.5 6.8 10.5 9V16.5" />
          <path d="M10.5 9C10.5 6.8 12 5.5 13.5 5.5C15 5.5 16 6.8 16 9V16.5C16 18.2 17.5 18.8 19.5 17" />
          <path d="M17.5 16.2L19.8 16.8L19.2 19" />
        </svg>
      );
    case 'sagittarius':
      return (
        <svg {...props}>
          <path d="M6 18L18 6" />
          <path d="M11.5 6H18V12.5" />
          <path d="M8.5 11.5L12.5 15.5" />
        </svg>
      );
    case 'capricorn':
      return (
        <svg {...props}>
          <path d="M5.5 7L9 16.5L12.5 8.5C13.3 6.8 15.2 6.5 16.2 8.2C17 9.6 16.8 12.5 16.2 15.2C15.6 17.8 17.2 19.2 18.8 18.5C20 18 20.2 16.2 19 15.2C17.8 14.2 16 15 14.5 17.5" />
        </svg>
      );
    case 'aquarius':
      return (
        <svg {...props}>
          <path d="M4.5 10.5L7.5 7.8L10.5 10.5L13.5 7.8L16.5 10.5L19.5 7.8" />
          <path d="M4.5 15.8L7.5 13.1L10.5 15.8L13.5 13.1L16.5 15.8L19.5 13.1" />
        </svg>
      );
    case 'pisces':
      return (
        <svg {...props}>
          <path d="M6.5 5C9.8 8.8 9.8 15.2 6.5 19" />
          <path d="M17.5 5C14.2 8.8 14.2 15.2 17.5 19" />
          <path d="M5 12H19" />
        </svg>
      );
    default:
      return null;
  }
}

const ASTRO_HIGHLIGHTS = {
  vedic: ['pisces', 'sagittarius', 'gemini'],
  western: ['aries', 'gemini'],
};

const ASTRO_SYSTEMS = {
  vedic: {
    label: 'Vedic',
    items: [
      { tag: 'Vedic Sun', value: 'Pisces · Core Nature' },
      { tag: 'Moon Sign', value: 'Sagittarius · Purva Ashadha' },
      { tag: 'Rising', value: 'Gemini 7° 12′ · Kundali' },
    ],
  },
  western: {
    label: 'Western',
    items: [
      { tag: 'Western Sun', value: 'Aries · Everyday Vibe' },
      { tag: 'Ascendant', value: 'Gemini · Expression' },
      { tag: 'Synastry', value: 'Jupiter meets Venus' },
    ],
  },
};

const CHAT_HINTS = [
  { key: 'openers', label: 'Opening Lines', text: 'Tap Miss Hearts anytime for clever opening lines.' },
  { key: 'dates', label: 'Date Ideas', text: 'Get fun date ideas shaped by both charts.' },
  { key: 'advice', label: 'Match Advice', text: 'Ask for advice on how well you two match.' },
];

export default function CompatibilitySection() {
  const sectionRef = useRef(null);
  const cardRefs = useRef([]);
  const gaugeCircleRef = useRef(null);
  const connectPathRef = useRef(null);
  const counterRef = useRef(null);

  const [astroTab, setAstroTab] = useState('vedic');
  const [hintIdx, setHintIdx] = useState(0);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      // Sticky card compression
      const cards = cardRefs.current.filter(Boolean);
      cards.forEach((card, idx) => {
        const nextCard = cards[idx + 1];
        if (!nextCard) return;

        gsap.to(card, {
          scale: 0.91,
          rotateX: -4,
          opacity: 0.42,
          ease: 'none',
          scrollTrigger: {
            trigger: nextCard,
            start: 'top 90%',
            end: 'top 20%',
            scrub: true,
          },
        });
      });

      // Animated circular compatibility indicator & smooth percentage counter (matches app screenshot 43%)
      if (gaugeCircleRef.current && counterRef.current) {
        const radius = 34;
        const circumference = 2 * Math.PI * radius;
        const targetPercent = 43;
        const targetOffset = circumference * (1 - targetPercent / 100);
        const counterObj = { val: 0 };

        gsap.set(gaugeCircleRef.current, {
          strokeDasharray: circumference,
          strokeDashoffset: circumference,
        });

        const card2 = cardRefs.current[1];
        if (card2) {
          gsap.to(gaugeCircleRef.current, {
            strokeDashoffset: targetOffset,
            duration: 1.35,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: card2,
              start: 'top 72%',
              once: true,
            },
          });

          gsap.to(counterObj, {
            val: targetPercent,
            duration: 1.35,
            ease: 'power3.out',
            onUpdate: () => {
              if (counterRef.current) {
                counterRef.current.textContent = `${Math.round(counterObj.val)}%`;
              }
            },
            scrollTrigger: {
              trigger: card2,
              start: 'top 72%',
              once: true,
            },
          });
        }
      }

      // Subtle connecting-line animation on Card 02
      if (connectPathRef.current && cardRefs.current[1]) {
        const len = connectPathRef.current.getTotalLength();
        gsap.set(connectPathRef.current, { strokeDasharray: len, strokeDashoffset: len });
        gsap.to(connectPathRef.current, {
          strokeDashoffset: 0,
          duration: 1.1,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: cardRefs.current[1],
            start: 'top 72%',
            once: true,
          },
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const currentAstro = ASTRO_SYSTEMS[astroTab];
  const currentHint = CHAT_HINTS[hintIdx];

  return (
    <section className="ar-stack-section" id="compatibility" ref={sectionRef}>
      <div className="ar-container">
        <div className="ar-stack-head">
          <h2 className="ar-h2">Cosmic Compatibility.</h2>
          <p className="ar-sub" style={{ marginTop: '12px' }}>
            Explore how your stars and personalities align before you say hello.
          </p>
        </div>

        <div className="ar-stack-deck">
          {/* Card 01: Interactive Vedic & Western Astrology Tabs + Animated Zodiac Symbols */}
          <article
            ref={(el) => {
              cardRefs.current[0] = el;
            }}
            className="ar-stack-card tone-dark"
          >
            <div>
              <div className="ar-stack-num">01</div>
              <h3 className="ar-stack-title">Your Birth Chart.</h3>
              <p className="ar-stack-line">
                Vedic Sun, Moon sign, Western Sun &amp; Rising Life Houses.
              </p>

              {/* Fine-line Vector Zodiac Medallions */}
              <div className="ar-zodiac-ribbon" aria-hidden="true">
                {ZODIAC_SIGNS.map((z, idx) => {
                  const isHighlighted = ASTRO_HIGHLIGHTS[astroTab]?.includes(z.id);
                  return (
                    <span
                      key={z.id}
                      title={z.name}
                      className={`ar-zodiac-glyph ${isHighlighted ? 'is-highlighted' : ''}`}
                      style={{ animationDelay: `${idx * 0.18}s` }}
                    >
                      <ZodiacGlyphSvg sign={z.id} size={15} />
                    </span>
                  );
                })}
              </div>

              {/* Interactive Vedic / Western Tabs */}
              <div className="ar-astro-tabs" role="tablist" aria-label="Astrology system">
                {Object.entries(ASTRO_SYSTEMS).map(([key, sys]) => {
                  const active = astroTab === key;
                  return (
                    <button
                      key={key}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      className={`ar-astro-tab ${active ? 'is-active' : ''}`}
                      onClick={() => setAstroTab(key)}
                    >
                      {active && (
                        <motion.span
                          layoutId="ar-astro-pill"
                          className="ar-astro-tab-bg"
                          transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                        />
                      )}
                      <span className="ar-astro-tab-label">{sys.label}</span>
                    </button>
                  );
                })}
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={astroTab}
                  className="ar-astro-readout"
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.22 }}
                >
                  {currentAstro.items.map((item) => (
                    <div className="ar-astro-row" key={item.tag}>
                      <span>{item.tag}</span>
                      <strong>{item.value}</strong>
                    </div>
                  ))}
                </motion.div>
              </AnimatePresence>
            </div>

            <div className="ar-stack-visual">
              <div className="ar-stack-phone">
                <img
                  src="/aura/app_screens/real_birthchart_signs.webp"
                  alt="Aura birth chart screen"
                  loading="lazy"
                />
              </div>
            </div>
          </article>

          {/* Card 02: Animated Circular Compatibility Ring + Smooth Counter + Connecting Line */}
          <article
            ref={(el) => {
              cardRefs.current[1] = el;
            }}
            className="ar-stack-card tone-sand"
          >
            <div>
              <div className="ar-stack-num">02</div>
              <h3 className="ar-stack-title">36-Guna &amp; Mulank Synastry.</h3>
              <p className="ar-stack-line">
                Ashtakoot Milan, planetary aspects, and birth root numbers.
              </p>

              <div className="ar-compat-widget">
                <div className="ar-ring-box" aria-label="Sample in-app compatibility preview">
                  <svg className="ar-ring-svg" viewBox="0 0 84 84">
                    <circle
                      cx="42"
                      cy="42"
                      r="34"
                      fill="none"
                      stroke="rgba(20, 18, 16, 0.12)"
                      strokeWidth="4.5"
                    />
                    <circle
                      ref={gaugeCircleRef}
                      cx="42"
                      cy="42"
                      r="34"
                      fill="none"
                      stroke="#8E703F"
                      strokeWidth="4.5"
                      strokeLinecap="round"
                      transform="rotate(-90 42 42)"
                    />
                  </svg>
                  <span ref={counterRef} className="ar-ring-val">43%</span>
                </div>

                <div className="ar-connect-pair">
                  <div className="ar-connect-labels">
                    <span className="ar-connect-sign">
                      <ZodiacGlyphSvg sign="sagittarius" size={13} />
                      <span>Sagittarius</span>
                    </span>
                    <span className="ar-connect-caption">Sample Preview</span>
                    <span className="ar-connect-sign">
                      <ZodiacGlyphSvg sign="taurus" size={13} />
                      <span>Taurus</span>
                    </span>
                  </div>
                  <svg className="ar-connect-svg" viewBox="0 0 180 24" fill="none" aria-hidden="true">
                    <circle cx="8" cy="12" r="3.5" fill="#141210" />
                    <path
                      ref={connectPathRef}
                      d="M12 12 Q 90 2, 168 12"
                      stroke="#8E703F"
                      strokeWidth="1.5"
                    />
                    <circle cx="172" cy="12" r="3.5" fill="#141210" />
                  </svg>
                  <p className="ar-connect-note">
                    Jupiter meets Venus · Mulank 2 &amp; 6
                  </p>
                </div>
              </div>
            </div>

            <div className="ar-stack-visual">
              <div className="ar-stack-phone">
                <img
                  src="/aura/app_screens/real_synastry_veronica.webp"
                  alt="Aura compatibility breakdown screen"
                  loading="lazy"
                />
              </div>
            </div>
          </article>

          {/* Card 03: Interactive Miss Hearts Guidance Transitions */}
          <article
            ref={(el) => {
              cardRefs.current[2] = el;
            }}
            className="ar-stack-card tone-paper"
          >
            <div>
              <div className="ar-stack-num">03</div>
              <h3 className="ar-stack-title">Private Chat &amp; Miss Hearts.</h3>
              <p className="ar-stack-line">
                End-to-end encrypted chat with your 24/7 AI dating helper.
              </p>

              <div className="ar-chat-hints">
                <div className="ar-hint-chips" role="tablist" aria-label="Miss Hearts modes">
                  {CHAT_HINTS.map((h, idx) => (
                    <button
                      key={h.key}
                      type="button"
                      role="tab"
                      aria-selected={hintIdx === idx}
                      className={`ar-hint-chip ${hintIdx === idx ? 'is-active' : ''}`}
                      onClick={() => setHintIdx(idx)}
                    >
                      {h.label}
                    </button>
                  ))}
                </div>

                <AnimatePresence mode="wait">
                  <motion.p
                    key={currentHint.key}
                    className="ar-hint-copy"
                    initial={{ opacity: 0, y: 5 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -5 }}
                    transition={{ duration: 0.2 }}
                  >
                    {currentHint.text}
                  </motion.p>
                </AnimatePresence>
              </div>
            </div>

            <div className="ar-stack-visual">
              <div className="ar-stack-phone">
                <img
                  src="/aura/app_screens/real_chat_veronica.webp"
                  alt="Aura encrypted chat screen"
                  loading="lazy"
                />
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
