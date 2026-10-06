import React from 'react';

const ZODIAC_ITEMS = [
  '♈ Aries',
  '♉ Taurus',
  '♊ Gemini',
  '♋ Cancer',
  '♌ Leo',
  '♍ Virgo',
  '♎ Libra',
  '♏ Scorpio',
  '♐ Sagittarius',
  '♑ Capricorn',
  '♒ Aquarius',
  '♓ Pisces',
  '✨ AI Kundli Match',
  '💫 Natal Synastry',
  '🌙 Moon Compatibility',
];

export default function PressMarquee() {
  const row = [...ZODIAC_ITEMS, ...ZODIAC_ITEMS];
  return (
    <section id="home-marquee" className="page-section">
      <div className="marquee-logos">
        <div className="logos">
          {[...row, ...row].map((item, i) => (
            <span key={i}>{item}</span>
          ))}
        </div>
      </div>
    </section>
  );
}
