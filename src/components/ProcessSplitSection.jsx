import React from 'react';

const SF = 'https://static1.squarespace.com/static/5f849628d9e593655838d0bf/t/';

export default function ProcessSplitSection({ onSelectProcess }) {
  return (
    <>
      <div className="process-row">
        {/* Left Split Card: Real Connections */}
        <section id="home-process-love-darksalmon-split-left" className="process-card">
          <img
            className="process-photo"
            src="/aura/real-2.png"
            alt="Couple walking together in a sunlit park"
            loading="lazy"
          />
          <span className="process-eyebrow">Real Connections</span>
          <h2>
            <em>Meet people who match</em><br />
            your energy.
          </h2>
          <p>
            Your Aura is unique. Your personality is unique. And the way you connect with someone is unique. Aura helps you discover people based not only on who they are, but also on how your energies may align.
          </p>
          <p className="process-quote">
            "Your next connection might be closer to the stars than you think."
          </p>
          <button
            className="btn"
            onClick={() => onSelectProcess && onSelectProcess('Real Connections')}
          >
            Find Your Match
          </button>
        </section>

        {/* Right Split Card: Dating with Intention */}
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
          <span className="process-eyebrow">Dating With Intention</span>
          <h2>
            <em>More than</em> a match.
          </h2>
          <p>
            A match is easy. A meaningful connection is different. Aura is designed for people who want to go beyond surface-level dating and discover whether there could be something deeper between two people.
          </p>
          <p className="process-quote">
            Less guessing. More understanding.
          </p>
          <button
            className="btn"
            onClick={() => onSelectProcess && onSelectProcess('Dating With Intention')}
          >
            Start Something Real
          </button>
        </section>
      </div>

      {/* Editorial Interstitial Banner: Dating Meets Astrology */}
      <section className="editorial-interstitial">
        <div className="interstitial-content">
          <span className="interstitial-eyebrow">A New Era of Dating</span>
          <h2 className="interstitial-title">
            <em>Dating meets astrology.</em>
          </h2>
          <p className="interstitial-desc">
            Aura brings together technology, astrology, and human connection to create a dating experience that feels more personal and intentional.
          </p>
          <blockquote className="interstitial-quote">
            "Swipe with curiosity. Connect with intention. Love with Aura."
          </blockquote>
          <div className="interstitial-brand">
            <img
              src="/aura/aura-cosmic-logo.png"
              alt="Aura Dating Cosmic Badge"
              className="interstitial-logo"
            />
            <p className="interstitial-caption">Where compatibility meets the cosmos.</p>
          </div>
        </div>
      </section>
    </>
  );
}
