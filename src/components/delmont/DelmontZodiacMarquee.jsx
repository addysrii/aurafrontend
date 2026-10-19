import React from 'react';

const ZODIAC_SIGNS = [
  { name: 'Aries', glyph: '♈', element: 'Fire', planet: 'Mars' },
  { name: 'Taurus', glyph: '♉', element: 'Earth', planet: 'Venus' },
  { name: 'Gemini', glyph: '♊', element: 'Air', planet: 'Mercury' },
  { name: 'Cancer', glyph: '♋', element: 'Water', planet: 'Moon' },
  { name: 'Leo', glyph: '♌', element: 'Fire', planet: 'Sun' },
  { name: 'Virgo', glyph: '♍', element: 'Earth', planet: 'Mercury' },
  { name: 'Libra', glyph: '♎', element: 'Air', planet: 'Venus' },
  { name: 'Scorpio', glyph: '♏', element: 'Water', planet: 'Pluto' },
  { name: 'Sagittarius', glyph: '♐', element: 'Fire', planet: 'Jupiter' },
  { name: 'Capricorn', glyph: '♑', element: 'Earth', planet: 'Saturn' },
  { name: 'Aquarius', glyph: '♒', element: 'Air', planet: 'Uranus' },
  { name: 'Pisces', glyph: '♓', element: 'Water', planet: 'Neptune' },
];

export default function DelmontZodiacMarquee() {
  const repeated = [...ZODIAC_SIGNS, ...ZODIAC_SIGNS];

  return (
    <section className="delmont-brands-section" aria-label="Zodiac Archetypes">
      <div className="delmont-brands-marquee">
        {repeated.map((sign, idx) => (
          <div key={`${sign.name}-${idx}`} className="delmont-zodiac-pill">
            <span className="delmont-zodiac-glyph">{sign.glyph}</span>
            <strong style={{ color: 'var(--delmont-cream)' }}>{sign.name}</strong>
            <span style={{ opacity: 0.6 }}>· {sign.element}</span>
            <span style={{ color: 'var(--delmont-gold)', fontSize: '0.8rem' }}>({sign.planet})</span>
          </div>
        ))}
      </div>
    </section>
  );
}
