import React, { useState } from 'react';
import { Sparkles, Play, Image as ImageIcon } from 'lucide-react';
import { InstagramIcon, FacebookIcon, TwitterIcon } from './SocialIcons';

export default function MatchHero({ onJoin, onLearnMore }) {
  const [useVideo, setUseVideo] = useState(true);

  return (
    <div className="match-hero-outer">
      {/* 1. Header Navigation Bar (Exact auradating.co.in Links) */}
      <header className="match-header-bar">
        <a href="#top" className="match-brand" aria-label="Aura Dating">
          <img 
            src="/aura/aura-logo-transparent.webp" 
            alt="Aura Dating" 
            style={{ height: 38, width: 'auto', objectFit: 'contain' }}
          />
        </a>

        <nav className="match-nav-links" aria-label="Primary Navigation">
          <a href="#about" className="match-nav-link">About</a>
          <a href="#how-it-works" className="match-nav-link">How It Works</a>
          <a href="#compatibility" className="match-nav-link">Compatibility</a>
          <a href="#join" className="match-nav-link">Join Us</a>
        </nav>

        <div className="match-header-actions">
          <button 
            type="button"
            className="match-btn-register" 
            onClick={() => onJoin && onJoin('Header Join Now')}
            style={{ background: 'var(--aura-gold)', color: '#120B24', fontWeight: 700 }}
          >
            Join Now
          </button>
        </div>
      </header>

      {/* 2. Hero Canvas Card */}
      <div className="match-hero-card">
        {/* Background Video or Sunset Photo */}
        <div className="match-hero-media-layer">
          {useVideo ? (
            <video
              className="match-hero-bg-video"
              src="/aura/hero-video-park.mp4"
              poster="/aura/hero-poster.webp"
              autoPlay
              muted
              loop
              playsInline
            />
          ) : (
            <img
              className="match-hero-bg-img"
              src="/aura/hero-sunset-couple.jpg"
              alt="Couple laughing together in golden sunlight"
              loading="eager"
            />
          )}
        </div>

        {/* Soft Parchment Sunset Warm Overlay */}
        <div className="match-hero-overlay" />

        {/* Hero Editorial Text & CTAs (Exact auradating.co.in copy + Luxury Styling) */}
        <div className="match-hero-content">
          <div className="match-hero-eyebrow-pill">
            <span className="match-live-pulse-dot" />
            <span>ASTROLOGY × MODERN DATING</span>
          </div>

          <div className="match-hero-title-group">
            <span className="match-hero-line-1">Find Love</span>
            <span className="match-hero-line-2">
              Written in the Stars.
            </span>
          </div>

          <p className="match-hero-desc" style={{ fontSize: 17, maxWidth: 460, marginBottom: 28, lineHeight: 1.6 }}>
            Aura brings astrology and modern dating together — so you can discover people who truly align with your energy and birth chart.
          </p>

          <div className="match-hero-ctas">
            <button 
              type="button"
              className="match-hero-btn-primary" 
              onClick={() => onJoin && onJoin('Hero Join Waitlist')}
            >
              <Sparkles size={17} strokeWidth={2} />
              Join the Waitlist
            </button>
            <button 
              type="button"
              className="match-hero-btn-secondary"
              onClick={onLearnMore}
            >
              See How It Works →
            </button>
          </div>

          {/* Video / Photo Switcher */}
          <button 
            type="button"
            className="match-video-toggle"
            onClick={() => setUseVideo(!useVideo)}
            title="Toggle between cinematic video and photo"
          >
            {useVideo ? (
              <>
                <ImageIcon size={14} /> Sunset Photo
              </>
            ) : (
              <>
                <Play size={14} fill="currentColor" /> Cinematic Video
              </>
            )}
          </button>
        </div>

        {/* 3. Bottom-Left Organic Scoop Cutout for Social Circles */}
        <div className="match-hero-social-cutout">
          <a 
            href="https://www.instagram.com/auradating.app/" 
            target="_blank" 
            rel="noreferrer" 
            className="match-social-circle-btn" 
            aria-label="Instagram"
          >
            <InstagramIcon size={17} />
          </a>
          <a 
            href="https://twitter.com" 
            target="_blank" 
            rel="noreferrer" 
            className="match-social-circle-btn" 
            aria-label="Twitter"
          >
            <TwitterIcon size={17} />
          </a>
          <a 
            href="https://facebook.com" 
            target="_blank" 
            rel="noreferrer" 
            className="match-social-circle-btn" 
            aria-label="Facebook"
          >
            <FacebookIcon size={17} />
          </a>
          <button 
            type="button" 
            className="match-social-circle-btn" 
            onClick={() => onJoin && onJoin('Love Story Heart')}
            aria-label="Heart connection"
          >
            <Sparkles size={17} color="var(--aura-gold)" />
          </button>
          <span className="match-social-badge-count">5.4k+ on Waitlist</span>
        </div>
      </div>
    </div>
  );
}
