import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const STACK_CARDS = [
  {
    num: '01',
    title: 'SYNASTRY',
    lead: 'Compatibility goes far beyond a single sun sign.',
    body: 'Aura maps Sun, Moon, Venus, and Mars placements into clear, human insights so you feel the resonance before you even say hello.',
    image: '/aura/real-1.webp',
    alt: 'Couple laughing over coffee on a first date',
  },
  {
    num: '02',
    title: 'INTENTION',
    lead: 'Slow down. Meet people who actually mean it.',
    body: 'No swipe fatigue, no graveyard of unanswered messages. Every detail on Aura is built for unhurried, authentic conversations.',
    image: '/aura/hero-sunset-couple.jpg',
    alt: 'Couple enjoying sunset together',
  },
  {
    num: '03',
    title: 'CHEMISTRY',
    lead: 'Feel the spark in the way you talk, think, and connect.',
    body: 'Discover how your elemental rhythms, emotional language, and daily energy complement each other naturally.',
    image: '/aura/real-2.webp',
    alt: 'Couple walking together at golden hour',
  },
  {
    num: '04',
    title: 'CONNECTION',
    lead: 'We do not just match profiles — we align orbits.',
    body: 'Technology, astrology, and real human warmth working quietly together to bring the right people into your life.',
    image: '/aura/synastry-footer.webp',
    alt: 'Celestial synastry connection',
  },
];

/**
 * Sticky Stacking Full-Width Editorial Cards (Carnilove-inspired).
 * Each luxury magazine card sticks cleanly as the next card glides up over it,
 * compressing & dimming the previous card in real time on scroll.
 */
export default function StackingEditorialDeck() {
  const sectionRef = useRef(null);
  const cardRefs = useRef([]);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      const cards = cardRefs.current.filter(Boolean);

      cards.forEach((card, idx) => {
        const nextCard = cards[idx + 1];
        if (!nextCard) return;

        // As the next card slides over this sticky card, smoothly scale down and dim this card
        gsap.to(card, {
          scale: 0.93,
          opacity: 0.52,
          ease: 'none',
          scrollTrigger: {
            trigger: nextCard,
            start: 'top 92%',
            end: 'top 18%',
            scrub: true,
          },
        });
      });

      // Subtle inner image parallax inside each card
      gsap.utils.toArray('.aura-stack-card-img').forEach((img) => {
        gsap.fromTo(
          img,
          { yPercent: -6, scale: 1.12 },
          {
            yPercent: 6,
            scale: 1.12,
            ease: 'none',
            scrollTrigger: {
              trigger: img.closest('.aura-stack-card'),
              start: 'top bottom',
              end: 'bottom top',
              scrub: true,
            },
          }
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section className="aura-stack-section" id="pillars-stack" ref={sectionRef}>
      <div className="delmont-container">
        <div className="aura-stack-header">
          <div className="delmont-hero-pill" style={{ marginBottom: '16px' }}>
            <span className="delmont-hero-pill-dot" />
            <span>What We Stand For</span>
          </div>
          <h2 className="aura-stack-big-title">
            WHAT WE STAND FOR IN EVERY MATCH, <em>EVERY MOMENT.</em>
          </h2>
        </div>

        <div className="aura-stack-list">
          {STACK_CARDS.map((card, idx) => (
            <article
              key={card.num}
              ref={(el) => {
                cardRefs.current[idx] = el;
              }}
              className="aura-stack-card"
              style={{ '--stack-index': idx }}
            >
              <div className="aura-stack-card-copy">
                <div className="aura-stack-card-top">
                  <span className="aura-stack-card-num">{card.num}</span>
                  <h3 className="aura-stack-card-title">{card.title}</h3>
                </div>
                <div className="aura-stack-card-bottom">
                  <p className="aura-stack-card-lead">{card.lead}</p>
                  <p className="aura-stack-card-body">{card.body}</p>
                </div>
              </div>

              <div className="aura-stack-card-media">
                <img
                  src={card.image}
                  alt={card.alt}
                  className="aura-stack-card-img"
                  loading="lazy"
                />
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
