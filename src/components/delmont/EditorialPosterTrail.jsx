import React, { useRef, useState } from 'react';

const POSTERS = [
  {
    kicker: 'FIRST DATES THAT LAST',
    src: '/aura/real-1.webp',
    alt: 'Couple laughing over coffee',
  },
  {
    kicker: 'GOLDEN HOUR CHEMISTRY',
    src: '/aura/hero-sunset-couple.jpg',
    alt: 'Couple sharing sunset',
  },
  {
    kicker: 'NATURAL AT HEART',
    src: '/aura/real-3.webp',
    alt: 'Quiet shared moment',
  },
  {
    kicker: 'ALIGNED BY THE STARS',
    src: '/aura/synastry-footer.webp',
    alt: 'Celestial synastry art',
  },
  {
    kicker: 'SLOW & INTENTIONAL',
    src: '/aura/real-2.webp',
    alt: 'Couple walking together',
  },
  {
    kicker: 'REAL ENERGY ONLY',
    src: '/aura/real-4.webp',
    alt: 'Day out together',
  },
];

/**
 * Tall Editorial Poster Strip with Infinite Glide + Floating Magnetic Cursor Pill
 * (inspired by Carnilove's "THE TRAIL" horizontal poster showcase).
 */
export default function EditorialPosterTrail({ onExploreClick }) {
  const pillRef = useRef(null);
  const stripRef = useRef(null);
  const [hovered, setHovered] = useState(false);

  const handleMouseMove = (e) => {
    if (!stripRef.current || !pillRef.current) return;
    const rect = stripRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    pillRef.current.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%)`;
  };

  const loop = [...POSTERS, ...POSTERS];

  return (
    <section className="aura-trail-section" id="moments" aria-label="Aura Moments">
      <div className="delmont-container">
        <div className="aura-trail-header">
          <h2 className="aura-trail-title">THE AURA ORBIT</h2>
          <p className="aura-trail-sub">
            Stories, rhythms, and real chemistry — from unhurried coffee dates to late-night conversations that feel written in the stars.
          </p>
        </div>
      </div>

      <div
        className="aura-trail-viewport"
        ref={stripRef}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        onMouseMove={handleMouseMove}
      >
        <div className="aura-trail-track">
          {loop.map((poster, i) => (
            <figure
              className="aura-trail-card"
              key={`${poster.kicker}-${i}`}
              aria-hidden={i >= POSTERS.length}
              onClick={onExploreClick}
            >
              <img src={poster.src} alt={i < POSTERS.length ? poster.alt : ''} loading="lazy" draggable="false" />
              <div className="aura-trail-card-scrim" />
              <figcaption className="aura-trail-card-kicker">{poster.kicker}</figcaption>
            </figure>
          ))}
        </div>

        {/* Floating Magnetic Cursor Pill */}
        <div
          ref={pillRef}
          className={`aura-trail-cursor-pill ${hovered ? 'is-visible' : ''}`}
          aria-hidden="true"
        >
          JOIN THE WAITLIST ✦
        </div>
      </div>
    </section>
  );
}
