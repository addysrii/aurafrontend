import React from 'react';

const SF = 'https://static1.squarespace.com/static/5f849628d9e593655838d0bf/t/';

export default function ProcessSplitSection({ onSelectProcess }) {
  return (
    <div className="process-row">
      {/* Left Split Card */}
      <section id="home-process-love-darksalmon-split-left" className="process-card">
        <img
          className="process-photo"
          src="/aura/real-1.png"
          alt="Couple laughing together over coffee on a first date"
          loading="lazy"
        />
        <h2>
          <em>Your birth chart.</em><br />
          Your compatibility. Your Aura.
        </h2>
        <p>
          Your birth details can reveal more than just your zodiac sign. Aura uses astrological insights to help you explore aspects of compatibility such as communication, emotional resonance, and shared values.
        </p>
        <button
          className="btn"
          onClick={() => onSelectProcess && onSelectProcess('Birth Chart Compatibility')}
        >
          Explore Compatibility
        </button>
      </section>

      {/* Right Split Card */}
      <section id="home-process-darksalmon-dreamy-split-right" className="process-card">
        <div className="flowers-box" style={{ position: 'absolute', inset: 0 }}>
          <img
            id="home-s3-center-1"
            className="about-flowers left"
            alt=""
            src={SF + '5f90834ce6fa3e43c35f75ae/1603306316127/davis-row-promise-flower.png'}
          />
        </div>

        <img
          className="process-photo"
          src="/aura/real-4.jpg"
          alt="Couple sharing a candlelit rooftop dinner at sunset"
          loading="lazy"
        />
        <h2>
          <em>More than</em> a match.
        </h2>
        <p>
          A match is easy. A meaningful connection is different. Aura is designed for people who want to go beyond surface-level dating and discover whether there could be something deeper between two people. Less guessing. More understanding.
        </p>
        <button
          className="btn"
          onClick={() => onSelectProcess && onSelectProcess('Meaningful Connection')}
        >
          Start Something Real
        </button>
      </section>
    </div>
  );
}
