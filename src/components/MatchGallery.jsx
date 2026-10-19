import React, { useState } from 'react';

const TILES = [
  {
    src: '/aura/real-1.webp',
    tag: 'Taurus & Cancer Synastry',
    title: 'First Spark · Olive Bar Cafe',
  },
  {
    src: '/aura/real-2.webp',
    tag: 'Earth & Air Harmony',
    title: 'Sunlit Walks · In the Park',
  },
  {
    src: '/aura/real-3.webp',
    tag: 'Water & Fire Passion',
    title: 'Golden Hour · Lake Sunset',
  },
  {
    src: '/aura/real-4.webp',
    tag: 'Kundli Soulmate Connection',
    title: 'Candlelit Sunset · Rooftop Romance',
  },
  {
    src: '/images/couple-stars.webp',
    tag: 'Celestial Synastry',
    title: 'Under the Stars · Deep Understanding',
  },
  {
    src: '/images/birth-chart.webp',
    tag: '12 Houses of Compatibility',
    title: 'The Natal Wheel · Planetary Alignments',
  },
  {
    src: '/images/energy-match.webp',
    tag: 'Complementary Energy',
    title: 'Aura Conjunction · Shared Values',
  },
  {
    src: '/aura/hero-sunset-couple.jpg',
    tag: 'Where Astrology Meets Attraction',
    title: 'Find Love · Written in the Stars',
  },
];

export default function MatchGallery({ onJoin }) {
  const [selectedPhoto, setSelectedPhoto] = useState(null);

  return (
    <section id="stories" className="match-section">
      <div className="match-section-head">
        <h2 className="match-section-title">Our World & Real Love Stories</h2>
        <p className="match-section-subtitle">
          Real people finding true emotional and astrological resonance.
        </p>
      </div>

      <div className="match-gallery-grid">
        {TILES.map((t) => (
          <div 
            key={t.title} 
            className="match-gallery-item"
            onClick={() => onJoin ? onJoin(t.tag) : setSelectedPhoto(t)}
          >
            <img src={t.src} alt={t.title} loading="lazy" />
            <div className="match-gallery-tag">
              <span>{t.tag}</span>
              {t.title}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
