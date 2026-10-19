import React from 'react';
import { ArrowRight, Sparkles } from 'lucide-react';

export default function DelmontHero({ onApplyClick }) {
  return (
    <section className="delmont-hero" id="top">
      {/* Background cinematic looping video from auradating.co.in */}
      <video
        className="delmont-hero-bg"
        src="/aura/hero-video-park.mp4"
        poster="/aura/hero-poster.webp"
        autoPlay
        muted
        loop
        playsInline
      />

      <div className="delmont-hero-grid">
        {/* Left Column: Editorial Information */}
        <div className="delmont-hero-info">
          <div className="delmont-hero-pill">
            <span className="delmont-hero-pill-dot" />
            <span>Astrology × Modern Dating</span>
          </div>

          <h1>
            Find Love Written<br />
            in the <span>Stars.</span>
          </h1>

          <p>
            Aura Dating brings astrology and modern dating together — so you can discover people who truly align with your energy.
          </p>

          <button 
            type="button" 
            className="delmont-btn delmont-btn-primary"
            onClick={onApplyClick}
          >
            Join the Waitlist <ArrowRight size={17} />
          </button>
        </div>

        {/* Right Column: Dual Overlapping Phones */}
        <div className="delmont-hero-phones">
          {/* Back Phone: Birth Chart Compatibility */}
          <div className="delmont-phone-card is-back">
            <img 
              src="/aura/app_screens/screen-2.webp" 
              alt="Aura Birth Chart & Synastry" 
            />
          </div>

          {/* Front Phone: Discovery & Matching */}
          <div className="delmont-phone-card is-front">
            <img 
              src="/aura/app_screens/screen-3.webp" 
              alt="Aura Discovery Profile" 
            />
          </div>
        </div>
      </div>
    </section>
  );
}
