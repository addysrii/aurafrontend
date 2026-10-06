import React, { useState, useEffect } from 'react';
import { Sparkles, MessageCircle, ShieldCheck, Compass, ArrowRight } from 'lucide-react';

const storiesData = [
  {
    id: 0,
    title: "Cosmic Synastry",
    tagline: "Natal charts calculated down to the second.",
    description: "Aura computes the synastry between your Sun, Moon, Rising, and Venus placements against real astronomical ephemeris data. We don't guess — we decode genuine planetary compatibility.",
    badge: "PRECISION ASTROLOGY",
    image: "/assets/onboarding_cosmic_synastry_dark.gif",
    accent: "#6C4DFF"
  },
  {
    id: 1,
    title: "Conversation Sparks",
    tagline: "Eliminate boring 'hey' & awkward silences.",
    description: "Every match comes pre-loaded with personalized celestial icebreakers, astrological tension triggers, and deep philosophical queries aligned with your mutual chart dynamics.",
    badge: "HIGH-CHEMISTRY CHATS",
    image: "/assets/onboarding_prompts_female_dark.gif",
    accent: "#EC4899"
  },
  {
    id: 2,
    title: "3D Face Verification",
    tagline: "100% real humans. Zero bots. Zero catfishes.",
    description: "Every member completes a 3D biometric liveness scan before entering the Aura Orbit. If they don't look like their photos, they don't get in. Period.",
    badge: "ZERO TOLERANCE BOTS",
    image: "/assets/onboarding_verify_female_dark.gif",
    accent: "#06B6D4"
  },
  {
    id: 3,
    title: "Celestial Orbit",
    tagline: "Curated daily alignments, not endless swiping.",
    description: "Instead of mindless infinite doom-scrolling, Aura presents your most aligned cosmic connections every sunset based on live astrological transits.",
    badge: "MINDFUL DATING",
    image: "/assets/discover_relax_dark.png",
    accent: "#F59E0B"
  }
];

export default function StorySparksSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const duration = 6000; // 6 seconds per story
    const step = 50; // update every 50ms
    const increment = (step / duration) * 100;

    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          setActiveIndex((curr) => (curr + 1) % storiesData.length);
          return 0;
        }
        return prev + increment;
      });
    }, step);

    return () => clearInterval(timer);
  }, [activeIndex]);

  const handleTabClick = (index) => {
    setActiveIndex(index);
    setProgress(0);
  };

  const activeStory = storiesData[activeIndex];

  return (
    <section id="sparks" className="stories-section">
      <div className="section-header-centered">
        <div className="section-pill glass-pill">
          <Sparkles size={14} className="text-purple" />
          <span>The Aura Experience</span>
        </div>
        <h2 className="section-title">
          Built differently. <br />
          <span className="gradient-text">Designed for meaningful sparks.</span>
        </h2>
        <p className="section-subtext">
          Explore how Aura redefines digital connection through celestial mathematics, uncompromised safety, and genuine chemistry.
        </p>
      </div>

      {/* Slice-style Story Container */}
      <div className="story-display-card glass-card">
        {/* Progress Bar Tabs (slice style) */}
        <div className="story-tabs-bar">
          {storiesData.map((story, idx) => (
            <button
              key={story.id}
              className={`story-tab-btn ${idx === activeIndex ? 'active' : ''}`}
              onClick={() => handleTabClick(idx)}
              aria-label={`View ${story.title}`}
            >
              <div className="story-tab-label-row">
                <span className="story-tab-title">{story.title}</span>
              </div>
              <div className="story-tab-progress-track">
                <div 
                  className="story-tab-progress-fill"
                  style={{
                    width: idx === activeIndex ? `${progress}%` : idx < activeIndex ? '100%' : '0%'
                  }}
                ></div>
              </div>
            </button>
          ))}
        </div>

        {/* Content Display */}
        <div className="story-content-grid">
          <div className="story-text-pane">
            <span className="story-badge" style={{ color: activeStory.accent, borderColor: activeStory.accent }}>
              {activeStory.badge}
            </span>
            <h3 className="story-main-heading">{activeStory.title}</h3>
            <p className="story-tagline-text">{activeStory.tagline}</p>
            <p className="story-desc-text">{activeStory.description}</p>
            
            <div className="story-action-row">
              <a href="#download" className="btn-slice-primary">
                <span>Experience {activeStory.title}</span>
                <ArrowRight size={16} />
              </a>
            </div>
          </div>

          <div className="story-visual-pane">
            <div className="story-media-box">
              <img 
                src={activeStory.image} 
                alt={activeStory.title} 
                className="story-media-img" 
              />
              <div className="story-media-ambient" style={{ background: `radial-gradient(circle, ${activeStory.accent}33 0%, transparent 70%)` }}></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
