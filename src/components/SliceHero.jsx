import React, { useState, useEffect } from 'react';

const STORIES = [
  {
    id: 'sparks',
    label: 'sparks offers',
    title: 'Instant cashback with spark',
    desc: 'Get new deals every week on your favourite brands, no codes, no waiting, just instant cashback',
    bgImage: 'https://res.cloudinary.com/slicepay/image/upload/f_auto,c_limit,w_1920,q_auto/v1772173096/website/slice-bank/desktop-sparks-bg.webp'
  },
  {
    id: 'slice-in-3',
    label: 'slice in 3',
    title: 'slice in 3',
    desc: 'Split your bills into 3 months without any interest or extra fees. Clean and simple.',
    bgImage: 'https://res.cloudinary.com/slicepay/image/upload/f_auto,c_limit,w_1920,q_auto/v1771864263/website/slice-bank/desktop-slice-in-3-bg.webp'
  },
  {
    id: 'rewards',
    label: 'Rewards',
    title: 'Rewards for your spends',
    desc: 'Earn fire on every transaction and redeem for cash, vouchers, and exclusive perks.',
    bgImage: 'https://res.cloudinary.com/slicepay/image/upload/f_auto,c_limit,w_1920,q_auto/v1772173096/website/slice-bank/desktop-rewards-bg.webp'
  }
];

export default function SliceHero() {
  const [activeStoryIdx, setActiveStoryIdx] = useState(0);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const duration = 5000;
    const intervalStep = 50;
    const stepIncrement = (intervalStep / duration) * 100;

    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          setActiveStoryIdx((curr) => (curr + 1) % STORIES.length);
          return 0;
        }
        return prev + stepIncrement;
      });
    }, intervalStep);

    return () => clearInterval(timer);
  }, [activeStoryIdx]);

  const selectStory = (idx) => {
    setActiveStoryIdx(idx);
    setProgress(0);
  };

  const currentStory = STORIES[activeStoryIdx];

  return (
    <>
      {/* 1. Full-bleed Hero Section (100dvh) */}
      <section id="hero" className="slice-fullscreen-hero">
        <picture className="slice-hero-bg-picture">
          <source 
            srcSet="https://res.cloudinary.com/slicepay/image/upload/f_auto,c_limit,w_1920,q_auto/v1771864258/website/slice-bank/desktop-hero-bg.webp" 
            media="(min-width: 640px)" 
          />
          <img 
            src="https://res.cloudinary.com/slicepay/image/upload/f_auto,c_limit,w_1920,q_auto/v1771864258/website/slice-bank/desktop-hero-bg.webp" 
            alt="slice hero" 
            className="slice-hero-bg-img"
          />
        </picture>
        <div className="slice-hero-overlay-center">
          <a href="#upi-credit-card" className="slice-scroll-cue" aria-label="Scroll down">
            <span className="slice-scroll-dot"></span>
          </a>
        </div>
      </section>

      {/* 2. Sticky Scroll-Driven Section (UPI Credit Card with Stacking Deck & Story Tabs) */}
      <section id="upi-credit-card" className="slice-credit-deck-section">
        {/* Deep Purple Header Text */}
        <div className="slice-credit-header-block">
          <h2 className="slice-credit-main-title font-bricolage">
            Spend anywhere <br className="hidden-mobile" />
            with UPI credit card
          </h2>
          <p className="slice-credit-main-sub font-lato">
            India's most flexible payment experience. <br className="hidden-mobile" />
            Use credit wherever UPI is accepted online, <br className="hidden-mobile" />
            offline, and everywhere in between.
          </p>
        </div>

        {/* The 3-Layer Stacking Deck */}
        <div className="slice-stack-deck-container">
          {/* Layer 1 (Back, lowest 86% width) */}
          <div className="slice-stack-layer layer-back">
            <img 
              src="https://res.cloudinary.com/slicepay/image/upload/f_auto,c_limit,w_1920,q_auto/v1772173096/website/slice-bank/desktop-rewards-bg.webp" 
              alt="Back card" 
              className="slice-stack-img" 
            />
            <div className="slice-stack-dim"></div>
          </div>

          {/* Layer 2 (Middle, 91% width) */}
          <div className="slice-stack-layer layer-middle">
            <img 
              src="https://res.cloudinary.com/slicepay/image/upload/f_auto,c_limit,w_1920,q_auto/v1771864263/website/slice-bank/desktop-slice-in-3-bg.webp" 
              alt="Middle card" 
              className="slice-stack-img" 
            />
            <div className="slice-stack-dim"></div>
          </div>

          {/* Layer 3 (Front active card, 96% width) */}
          <div className="slice-stack-layer layer-front">
            <img 
              src={currentStory.bgImage} 
              alt={currentStory.title} 
              className="slice-stack-img active-img" 
            />
            <div className="slice-stack-vignette"></div>

            {/* Floating Frosted Glass Story Card on Left */}
            <div className="slice-floating-story-card">
              <h3 className="slice-floating-title font-bricolage">
                {currentStory.title}
              </h3>
              <p className="slice-floating-desc font-lato">
                {currentStory.desc}
              </p>
            </div>

            {/* Bottom 3 Progress Bar Tabs */}
            <div className="slice-bottom-progress-bar-row">
              {STORIES.map((s, idx) => (
                <button
                  key={s.id}
                  type="button"
                  className="slice-progress-tab-btn"
                  onClick={() => selectStory(idx)}
                >
                  <span className={`slice-tab-name font-bricolage ${idx === activeStoryIdx ? 'active' : ''}`}>
                    {s.label}
                  </span>
                  <div className="slice-tab-track">
                    <div 
                      className="slice-tab-fill"
                      style={{
                        width: idx === activeStoryIdx ? `${progress}%` : idx < activeStoryIdx ? '100%' : '0%'
                      }}
                    ></div>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
