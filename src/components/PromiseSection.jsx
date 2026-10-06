import React from 'react';

const SF = 'https://static1.squarespace.com/static/5f849628d9e593655838d0bf/t/';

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
            src={SF + '5f904a7b4c31c05f7dfa3947/1603291771331/davis-row-home-tulip.png'}
          />
          <img
            id="home-s2-center-1"
            className="about-flowers right"
            alt=""
            src={SF + '5fd0f0ae326be838644cb50c/1607528622691/davis-row-promise-petals.png'}
          />
          <img
            id="home-s2-right-1"
            className="about-flowers right"
            alt=""
            src={SF + '5fd0e10912264b5dfdd7b436/1607524618087/davis-row-lily-flower.png'}
          />
          <img
            id="home-s2-right-2"
            className="about-flowers right"
            alt=""
            src={SF + '5f904a70258d867e67afd6c3/1603291760750/davis-row-home-flower.png'}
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
                src="/aura/real-1.png"
                alt="Couple laughing together over coffee on a first date"
                loading="lazy"
              />
            </div>
            {/* Secondary Inset Arch Photo */}
            <div className="about-photo-inset">
              <img
                src="/aura/real-3.jpg"
                alt="Couple watching the sunset together by the lake"
                loading="lazy"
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
