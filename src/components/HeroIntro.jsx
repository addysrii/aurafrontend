import React from 'react';
import { BOTANICALS } from '../constants/botanicals';

export default function HeroIntro({ onJoin }) {
  return (
    <section id="home-intro" className="page-section">
      {/* Floating Botanicals from Davis Row aesthetic */}
      <div className="flowers-box">
        <img
          id="home-s1-left-1"
          className="about-flowers left"
          alt=""
          src={BOTANICALS.branchLeft}
        />
        <img
          id="home-s1-left-2"
          className="about-flowers left"
          alt=""
          src={BOTANICALS.petals}
        />
        <img
          id="home-s1-right-1"
          className="about-flowers right"
          alt=""
          src={BOTANICALS.branchRight}
        />
        <img
          id="home-s1-right-2"
          className="about-flowers right"
          alt=""
          src={BOTANICALS.promisePetals}
        />
      </div>

      {/* Full-Width Cinematic Romance Video Banner */}
      <div className="hero-video-fullwidth">
        <video
          src="/aura/hero-video-park.mp4"
          poster="/aura/hero-poster.webp"
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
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
