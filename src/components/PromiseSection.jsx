import React from 'react';
import { BOTANICALS } from '../constants/botanicals';

export default function PromiseSection() {
  return (
    <section id="home-about" className="page-section">
      <div id="about" style={{ position: 'absolute', top: -100 }} />
      <div className="page-content">
        <div className="flowers-box">
          <img
            id="home-s2-left-1"
            className="about-flowers left"
            alt=""
            src={BOTANICALS.tulipStem}
          />
          <img
            id="home-s2-center-1"
            className="about-flowers right"
            alt=""
            src={BOTANICALS.promisePetals}
          />
          <img
            id="home-s2-right-1"
            className="about-flowers right"
            alt=""
            src={BOTANICALS.lilyFlower}
          />
          <img
            id="home-s2-right-2"
            className="about-flowers right"
            alt=""
            src={BOTANICALS.delicateStem}
          />
        </div>

        <div className="about-editorial-grid">
          <div className="about-editorial-text">
            <span className="about-eyebrow">Why Aura</span>
            <h2 className="about-heading">
              Dating, but with a <em>deeper connection.</em>
            </h2>
            <div className="about-paragraphs">
              <p>
                Modern dating can feel overwhelming. Endless profiles, endless swipes, and very little clarity. Aura takes a different approach.
              </p>
              <p>
                By bringing astrology into the dating experience, Aura helps you understand potential compatibility on a deeper level. Discover how your personalities, energies, and astrological traits may complement each other before taking the next step.
              </p>
              <p className="about-closing">
                Meet someone. Explore your connection. Let the stars add a little guidance.
              </p>
            </div>
          </div>

          <div className="about-photo-composition">
            {/* Primary Arch Photo */}
            <div className="about-photo-main">
              <img
                src="/aura/real-1.webp"
                alt="Couple laughing together over coffee on a first date"
                loading="lazy"
                decoding="async"
              />
            </div>
            {/* Secondary Inset Arch Photo */}
            <div className="about-photo-inset">
              <img
                src="/aura/real-3.webp"
                alt="Couple watching the sunset together by the lake"
                loading="lazy"
                decoding="async"
              />
            </div>
            {/* Floating Glassmorphic Badge */}
            <div className="about-floating-badge">
              <p className="badge-title">✨ More than a match</p>
              <p className="badge-sub">Because the right connection is more than a coincidence.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
