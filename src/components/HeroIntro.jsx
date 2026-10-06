import React from 'react';

const SF = 'https://static1.squarespace.com/static/5f849628d9e593655838d0bf/t/';

export default function HeroIntro({ onJoin }) {
  return (
    <section id="home-intro" className="page-section">
      {/* Floating Botanicals from Davis Row aesthetic */}
      <div className="flowers-box">
        <img
          id="home-s1-left-1"
          className="about-flowers left"
          alt=""
          src={SF + '5fd15ca7871f8c6e594d6dfc/1607556264410/davis-row-wedding-planning-flowers-home.png'}
        />
        <img
          id="home-s1-left-2"
          className="about-flowers left"
          alt=""
          src={SF + '5fb280646974817ac16fcab4/1605533796448/davis-row-home-intro-petals.png'}
        />
        <img
          id="home-s1-right-1"
          className="about-flowers right"
          alt=""
          src={SF + '5f9b0b1332a27a55b4c18216/1603996435900/davis-row-wedding-planning-flowers-1.png'}
        />
      </div>

      {/* Full-Width Cinematic Romance Video Banner */}
      <div className="hero-video-fullwidth">
        <video
          src="/aura/hero-video-park.mp4"
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
        />
      </div>

      <div className="page-content">
        {/* Lead Editorial Copy from auradating.co.in */}
        <div className="hero-editorial-copy">
          <h1 className="hero-headline">
            Find Love <em>Written in the Stars.</em>
          </h1>
          <p className="intro-tagline">
            Aura Dating brings astrology and modern dating together — so you can discover people who truly align with your energy.
          </p>

          <div className="hero-cta">
            <button className="btn-outline" onClick={onJoin}>
              Join the Waitlist
            </button>
          </div>

          <div className="scroll-indicator">
            <span>Scroll</span>
            <div className="line" />
          </div>
        </div>
      </div>
    </section>
  );
}
