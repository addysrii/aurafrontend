import React, { useState, useRef } from 'react';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';
import { Sparkles, Heart, Star, ShieldCheck, Compass, ArrowDown } from 'lucide-react';

export default function HeroSection() {
  const containerRef = useRef(null);
  const [liked, setLiked] = useState(false);
  const [superLiked, setSuperLiked] = useState(false);

  // Parallax scroll tracking
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 85,
    damping: 25,
    restDelta: 0.001
  });

  // Typography Parallax (glides up and fades)
  const textY = useTransform(smoothProgress, [0, 0.4], [0, -140]);
  const textOpacity = useTransform(smoothProgress, [0, 0.28], [1, 0]);
  const textScale = useTransform(smoothProgress, [0, 0.4], [1, 0.92]);

  // Cosmic 3D Card Parallax (rises from bottom, settles into majestic center, tilts in 3D)
  const cardY = useTransform(smoothProgress, [0, 0.45, 0.85], [320, 0, -40]);
  const cardScale = useTransform(smoothProgress, [0, 0.45, 0.85], [0.88, 1, 0.96]);
  const cardRotateX = useTransform(smoothProgress, [0, 0.4], [16, 0]);

  // Zodiac astrolabe wheel rotation behind card
  const wheelRotation = useTransform(smoothProgress, [0, 1], [0, 180]);

  const triggerLike = () => {
    setLiked(true);
    setTimeout(() => setLiked(false), 2000);
  };

  const triggerSuperLike = () => {
    setSuperLiked(true);
    setTimeout(() => setSuperLiked(false), 2500);
  };

  return (
    <div ref={containerRef} className="hero-parallax-scroll-deck" id="experience">
      {/* Sticky Full-Viewport Stage */}
      <div className="hero-sticky-stage">
        {/* Cinematic Ambient Background Video */}
        <div className="hero-ambient-video-wrapper">
          <video 
            autoPlay 
            loop 
            muted 
            playsInline 
            className="hero-bg-video"
          >
            <source src="/assets/bg.mp4" type="video/mp4" />
          </video>
          {/* Film Grain & Vignette Overlay */}
          <div className="hero-vignette-overlay"></div>
        </div>

        {/* Monolithic Title & Mission Text */}
        <motion.div 
          style={{ y: textY, opacity: textOpacity, scale: textScale }}
          className="hero-monolith-block"
        >
          <div className="luxury-capsule hero-status-pill">
            <span className="live-sparkle-dot"></span>
            <span className="font-syne">AURA 2.0 • COSMIC SYNASTRY</span>
          </div>

          <h1 className="hero-monolith-heading font-syne">
            WRITTEN IN THE STARS.<br />
            <span className="gold-gradient-text">MATCHED BY CHEMISTRY.</span>
          </h1>

          <p className="hero-monolith-desc">
            India's most sophisticated cosmic dating experience. Real planetary synastry, 100% biometrically verified humans, and authentic chemistry decoded before the first hello.
          </p>

          <div className="hero-scroll-prompt">
            <span className="prompt-label font-syne">SCROLL TO EXPERIENCE</span>
            <div className="prompt-indicator-bar">
              <div className="prompt-fill-anim"></div>
            </div>
          </div>
        </motion.div>

        {/* 3D Cosmic Device / Card Showcase */}
        <div className="hero-3d-scene">
          {/* Golden Rotating Astrolabe Wheel (Behind Card) */}
          <motion.div 
            style={{ rotate: wheelRotation }}
            className="astrolabe-wheel-ring"
          >
            <svg viewBox="0 0 600 600" className="astrolabe-svg">
              <circle cx="300" cy="300" r="280" stroke="rgba(229, 184, 105, 0.25)" strokeWidth="1" strokeDasharray="4 8" fill="none" />
              <circle cx="300" cy="300" r="240" stroke="rgba(229, 184, 105, 0.15)" strokeWidth="1" fill="none" />
              <circle cx="300" cy="300" r="200" stroke="rgba(229, 184, 105, 0.1)" strokeWidth="1" strokeDasharray="2 6" fill="none" />
              {/* Constellation Nodes */}
              <circle cx="300" cy="20" r="4" fill="#E5B869" />
              <circle cx="580" cy="300" r="4" fill="#E5B869" />
              <circle cx="300" cy="580" r="4" fill="#E5B869" />
              <circle cx="20" cy="300" r="4" fill="#E5B869" />
            </svg>
          </motion.div>

          {/* 3D Elevated Cosmic Card */}
          <motion.div 
            style={{ 
              y: cardY, 
              scale: cardScale, 
              rotateX: cardRotateX 
            }}
            className="cosmic-3d-card-frame"
          >
            <div className="card-glass-body">
              {/* Real Artwork / Photo */}
              <img 
                src="/assets/splash_cosmic_illustration.png" 
                alt="Cosmic Match Profile" 
                className="card-media-background" 
              />
              <div className="card-inner-shadow-mask"></div>

              {/* Top Floating Glass Badges */}
              <div className="card-top-badges-row">
                <div className="luxury-capsule card-synergy-pill">
                  <Sparkles size={14} className="text-gold" />
                  <span className="font-syne font-bold text-gold">98.4%</span>
                  <span className="text-xs text-white/80">Harmonic Synastry</span>
                </div>

                <div className="luxury-capsule card-verified-pill">
                  <ShieldCheck size={14} color="#06B6D4" />
                  <span className="text-xs font-semibold text-cyan">Verified Human</span>
                </div>
              </div>

              {/* Bottom Profile Details */}
              <div className="card-bottom-details">
                <div className="profile-name-row">
                  <h3 className="profile-name font-syne">Aarohi, 24</h3>
                  <span className="profile-zodiac-tag font-syne">♌ LEO SUN</span>
                </div>

                <p className="profile-quote">
                  "Architect & amateur astronomer. Looking for a connection whose Venus makes sweet aspects with my Mars."
                </p>

                {/* Aspect Placements Bar */}
                <div className="placements-pills-wrap">
                  <span className="placement-badge">Sun in Leo • 5th House</span>
                  <span className="placement-badge">Moon in Sagittarius</span>
                  <span className="placement-badge gold-highlight">Venus Trine Mars (0.8°)</span>
                </div>

                {/* Interactive Action Bar */}
                <div className="card-action-bar">
                  <button 
                    className="card-btn-action btn-action-pass"
                    onClick={() => setLiked(false)}
                    aria-label="Pass"
                  >
                    ✕
                  </button>
                  <button 
                    className="card-btn-action btn-action-superlike"
                    onClick={triggerSuperLike}
                    aria-label="Cosmic Superlike"
                  >
                    <Star size={22} fill="#E5B869" color="#E5B869" />
                  </button>
                  <button 
                    className="card-btn-action btn-action-like"
                    onClick={triggerLike}
                    aria-label="Like"
                  >
                    <Heart size={22} fill={liked ? "#F43F5E" : "none"} color="#F43F5E" />
                  </button>
                </div>
              </div>

              {/* Toasts */}
              {superLiked && (
                <div className="card-overlay-toast">
                  <Star size={48} className="toast-star-anim" fill="#E5B869" color="#E5B869" />
                  <h4 className="font-syne">COSMIC SUPERLIKE!</h4>
                  <p>Aura aligned your charts and notified Aarohi.</p>
                </div>
              )}

              {liked && (
                <div className="card-overlay-toast">
                  <Heart size={48} className="toast-heart-anim" fill="#F43F5E" color="#F43F5E" />
                  <h4 className="font-syne">CELESTIAL SPARK!</h4>
                  <p>You vibed with Aarohi's chart.</p>
                </div>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
