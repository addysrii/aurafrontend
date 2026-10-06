import React from 'react';
import { BOTANICALS } from '../constants/botanicals';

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
    src: '/aura/og-banner.png',
    tag: 'Where Astrology Meets Attraction',
    title: 'Find Love · Written in the Stars',
  },
];

export default function OurWorldSection({ onJoin }) {
  return (
    <section id="home-our-world" className="page-section">
      <div className="page-content">
        {/* Editorial Botanicals framing empty space */}
        <div className="flowers-box">
          <img
            id="home-world-flower-1"
            className="about-flowers left"
            alt=""
            src={BOTANICALS.branchLeft}
          />
          <img
            id="home-world-flower-2"
            className="about-flowers right"
            alt=""
            src={BOTANICALS.lilyFlower}
          />
        </div>

        <h1 className="world-title"><em>Our</em> World</h1>

        <p className="world-intro">
          You don't have to leave everything to chance. Aura combines the familiarity of modern dating with the ancient wisdom of astrology to give you another perspective when meeting someone new.
        </p>

        <div className="world-grid">
          {TILES.map((tile, i) => (
            <div className="world-tile" key={i}>
              <img src={tile.src} alt={tile.title} loading="lazy" decoding="async" />
              <div className="world-caption">
                <h4>{tile.tag}</h4>
                <p><em>{tile.title}</em></p>
              </div>
            </div>
          ))}
        </div>

        <div className="world-cta">
          <button className="btn-outline" onClick={onJoin}>
            Explore Compatibility
          </button>
        </div>

        <h3 className="press-title">
          <em>Dating meets astrology.</em>
        </h3>
      </div>
    </section>
  );
}
