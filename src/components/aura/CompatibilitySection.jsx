import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const DECK_CARDS = [
  {
    num: '01',
    title: 'Your Birth Chart.',
    line: 'Vedic Sun, Moon sign, Western Sun & Rising Life Houses.',
    tone: 'tone-dark',
    type: 'phone',
    src: '/aura/app_screens/real_birthchart_signs.webp',
    alt: 'Aura birth chart screen',
  },
  {
    num: '02',
    title: '36-Guna & Mulank Synastry.',
    line: 'Ashtakoot Milan, planetary aspects, and birth root numbers.',
    tone: 'tone-sand',
    type: 'phone',
    src: '/aura/app_screens/real_synastry_veronica.webp',
    alt: 'Aura compatibility breakdown screen',
  },
  {
    num: '03',
    title: 'Private Chat & Miss Hearts.',
    line: 'End-to-end encrypted chat with your 24/7 AI dating helper.',
    tone: 'tone-paper',
    type: 'phone',
    src: '/aura/app_screens/real_chat_veronica.webp',
    alt: 'Aura encrypted chat screen',
  },
];

export default function CompatibilitySection() {
  const sectionRef = useRef(null);
  const cardRefs = useRef([]);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      const cards = cardRefs.current.filter(Boolean);
      cards.forEach((card, idx) => {
        const nextCard = cards[idx + 1];
        if (!nextCard) return;

        gsap.to(card, {
          scale: 0.94,
          opacity: 0.48,
          ease: 'none',
          scrollTrigger: {
            trigger: nextCard,
            start: 'top 90%',
            end: 'top 22%',
            scrub: true,
          },
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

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
          {DECK_CARDS.map((card, i) => (
            <article
              key={card.num}
              ref={(el) => {
                cardRefs.current[i] = el;
              }}
              className={`ar-stack-card ${card.tone}`}
            >
              <div>
                <div className="ar-stack-num">{card.num}</div>
                <h3 className="ar-stack-title">{card.title}</h3>
                <p className="ar-stack-line">{card.line}</p>
              </div>

              <div className="ar-stack-visual">
                <div className="ar-stack-phone">
                  <img src={card.src} alt={card.alt} loading="lazy" />
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
