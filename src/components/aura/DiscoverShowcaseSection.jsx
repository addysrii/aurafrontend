import React, { useRef, useState } from 'react';

const REEL_ITEMS = [
  {
    label: 'Discover Prompts',
    src: '/aura/app_screens/real_prompts_dual_cards.webp',
    alt: 'Aura profile prompt cards screen',
    isPhoto: false,
  },
  {
    label: 'Rewind & Filters',
    src: '/aura/app_screens/real_rewind_filters.webp',
    alt: 'Aura rewind and horoscope filter controls',
    isPhoto: false,
  },
  {
    label: 'Birth Chart',
    src: '/aura/app_screens/real_birthchart_signs.webp',
    alt: 'Aura Vedic and Western birth chart screen',
    isPhoto: false,
  },
  {
    label: '36-Guna Synastry',
    src: '/aura/app_screens/real_synastry_veronica.webp',
    alt: 'Aura compatibility synastry report screen',
    isPhoto: false,
  },
  {
    label: 'Miss Hearts AI',
    src: '/aura/app_screens/real_miss_hearts_ai.webp',
    alt: 'Miss Hearts 24/7 AI dating helper inside Aura',
    isPhoto: false,
  },
  {
    label: 'Encrypted Chat',
    src: '/aura/app_screens/real_chat_veronica.webp',
    alt: 'Aura end-to-end encrypted chat screen',
    isPhoto: false,
  },
];

export default function DiscoverShowcaseSection() {
  const viewportRef = useRef(null);
  const pillRef = useRef(null);
  const [hovered, setHovered] = useState(false);

  const handleMouseMove = (e) => {
    if (!viewportRef.current || !pillRef.current) return;
    const rect = viewportRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    pillRef.current.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%)`;
  };

  const loop = [...REEL_ITEMS, ...REEL_ITEMS];

  return (
    <section className="ar-reel-section" id="discover">
      <div className="ar-container">
        <div className="ar-reel-head">
          <h2 className="ar-h2">Inside Aura.</h2>
          <p className="ar-sub">Birth charts, astrological match scores, prompts, and Miss Hearts.</p>
        </div>
      </div>

      <div
        className="ar-reel-viewport"
        ref={viewportRef}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        onMouseMove={handleMouseMove}
      >
        <div className="ar-reel-track">
          {loop.map((item, i) => (
            <figure
              className="ar-reel-card"
              key={`${item.label}-${i}`}
              aria-hidden={i >= REEL_ITEMS.length}
            >
              <div className={`ar-reel-frame ${item.isPhoto ? 'is-photo' : ''}`}>
                <img
                  src={item.src}
                  alt={i < REEL_ITEMS.length ? item.alt : ''}
                  loading="lazy"
                  draggable="false"
                />
              </div>
              <figcaption className="ar-reel-label">{item.label}</figcaption>
            </figure>
          ))}
        </div>

        <div
          ref={pillRef}
          className={`ar-cursor-pill ${hovered ? 'is-visible' : ''}`}
          aria-hidden="true"
        >
          Pause &amp; view
        </div>
      </div>
    </section>
  );
}
