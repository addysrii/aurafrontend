import React from 'react';
import { BOTANICALS } from '../constants/botanicals';

export default function ProcessSplitSection({ onSelectProcess }) {
  return (
    <>
      <div className="process-row">
        {/* Left Split Card: Real Connections */}
        <section id="home-process-love-darksalmon-split-left" className="process-card">
          <div className="flowers-box">
            <img
              id="home-s3-left-1"
              className="about-flowers left"
              alt=""
              src={BOTANICALS.tulipStem}
            />
          </div>

          <img
            className="process-photo"
            src="/aura/real-2.webp"
            alt="Couple walking together in a sunlit park"
            loading="lazy"
            decoding="async"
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
          <div className="flowers-box">
            <img
              id="home-s3-center-1"
              className="about-flowers right"
              alt=""
              src={BOTANICALS.promiseBlossom}
            />
          </div>

          <img
            className="process-photo"
            src="/aura/real-4.webp"
            alt="Couple sharing a candlelit rooftop dinner at sunset"
            loading="lazy"
            decoding="async"
          />
          <span className="process-eyebrow">Dating With Intention</span>
          <h2>
            <em>More than</em> a match.
          </h2>
          <p>
            A match is easy. A meaningful connection is different. Aura is designed for people who want to go beyond surface-level dating and discover whether there could be something deeper between two people.
          </p>
          <p className="process-quote">
            "Real connections start when two energies truly align."
          </p>
          <button
            className="btn"
            onClick={() => onSelectProcess && onSelectProcess('Dating with Intention')}
          >
            Start Exploring
          </button>
        </section>
      </div>

      <div className="process-quote-bar">
        <h3>
          Because <em>love is more than a swipe</em> — it's alignment.
        </h3>
      </div>
    </>
  );
}
