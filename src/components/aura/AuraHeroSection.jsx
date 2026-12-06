import React, { useEffect, useRef, useState } from 'react';
import { ArrowRight, ChevronDown } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const DRIFT_PETALS = [
  { src: '/aura/hero-layers/petal-1.png', left: '12%', top: '14%', size: 22, dur: 11, delay: 0 },
  { src: '/aura/hero-layers/petal-2.png', left: '28%', top: '8%', size: 18, dur: 13.5, delay: 2.1 },
  { src: '/aura/hero-layers/petal-3.png', left: '46%', top: '16%', size: 16, dur: 12, delay: 4.2 },
  { src: '/aura/hero-layers/petal-4.png', left: '66%', top: '10%', size: 20, dur: 14, delay: 1.4 },
  { src: '/aura/hero-layers/petal-1.png', left: '82%', top: '18%', size: 19, dur: 11.5, delay: 3.5 },
  { src: '/aura/hero-layers/petal-2.png', left: '20%', top: '34%', size: 15, dur: 15, delay: 5.1 },
  { src: '/aura/hero-layers/petal-3.png', left: '74%', top: '30%', size: 17, dur: 12.8, delay: 2.8 },
];

const WELCOME_LINES = [
  "Hey! I'm Miss Hearts — welcome to Aura Dating!",
  "I'm your 24/7 cosmic dating companion.",
  "Tap me to chat, or scroll down to reveal Aura ↓",
];

export default function AuraHeroSection({ onDiscoverClick, onWaitlistClick }) {
  const heroRef = useRef(null);
  const bgRef = useRef(null);
  const farMountainsRef = useRef(null);
  const midMountainsRef = useRef(null);
  const blossomLeftRef = useRef(null);
  const blossomRightRef = useRef(null);
  const coupleRef = useRef(null);
  const rocksRef = useRef(null);
  const contentRef = useRef(null);
  const [welcomeWink, setWelcomeWink] = useState(false);
  const [lineIndex, setLineIndex] = useState(0);

  const handleMascotTap = () => {
    setLineIndex((prev) => (prev + 1) % WELCOME_LINES.length);
    setWelcomeWink(true);
    window.setTimeout(() => setWelcomeWink(false), 420);
  };

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    let winkTimeout = 0;
    const winkInterval = window.setInterval(() => {
      setWelcomeWink(true);
      winkTimeout = window.setTimeout(() => setWelcomeWink(false), 360);
    }, 3200);

    const lineInterval = window.setInterval(() => {
      setLineIndex((prev) => (prev + 1) % WELCOME_LINES.length);
    }, 3800);

    return () => {
      window.clearInterval(winkInterval);
      window.clearInterval(lineInterval);
      window.clearTimeout(winkTimeout);
    };
  }, []);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !heroRef.current) return;

    const ctx = gsap.context(() => {
      // Initial states for pinned scroll-scrubbed scene build
      gsap.set(
        [
          '.ar-blossom-left-img',
          '.ar-blossom-right-img',
          '.ar-ch-petals',
          '.ar-ch-mountains-img',
          '.ar-ch-mountains-mid-img',
          '.ar-ch-rocks-img',
          '.ar-ch-couple-img',
          '.ar-cinema-fade',
        ],
        { opacity: 0 }
      );
      gsap.set('.ar-cinema-line-inner', { yPercent: 115 });
      gsap.set('.ar-blossom-left-img', { x: -120 });
      gsap.set('.ar-blossom-right-img', { x: 120 });
      gsap.set('.ar-ch-mountains-img', { y: 110 });
      gsap.set('.ar-ch-mountains-mid-img', { y: 140 });
      gsap.set('.ar-ch-rocks-img', { y: 120 });
      gsap.set('.ar-ch-couple-img', { y: 90, scale: 0.92 });
      gsap.set('.ar-cinema-fade', { y: 24 });

      // Pinned Scroll-Scrubbed Sequence:
      // 1. Branches & flowers -> 2. Mountains -> 3. Rocks & Couple -> 4. Headline & CTAs
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: heroRef.current,
          start: 'top top+=66',
          end: '+=2200',
          pin: true,
          anticipatePin: 1,
          scrub: 0.65,
        },
      });

      // Subtle atmospheric sky drift throughout the entire pinned scroll (0.03x)
      tl.to(bgRef.current, { y: 28, ease: 'none', duration: 10 }, 0)
        // Miss Hearts welcome overlay swoops out & disables clicks as user begins scrolling
        .to(
          '.ar-ch-scroll-hint',
          { autoAlpha: 0, y: -48, scale: 0.94, duration: 0.85, ease: 'power2.in' },
          0
        )
        .set('.ar-ch-roaming-mascot', { pointerEvents: 'none' }, 0.35)

        // Stage 1: Branches & flowers glide in (0 -> 2.4)
        .to('.ar-blossom-left-img', { x: 0, opacity: 1, duration: 1.6, ease: 'power2.out' }, 0.2)
        .to('.ar-blossom-right-img', { x: 0, opacity: 1, duration: 1.6, ease: 'power2.out' }, 0.7)
        .to('.ar-ch-petals', { opacity: 1, duration: 1.2 }, 1.2)

        // Stage 2: Mountains rise layer by layer (2.2 -> 4.8)
        .to('.ar-ch-mountains-img', { y: 0, opacity: 0.82, duration: 1.8, ease: 'power2.out' }, 2.2)
        .to('.ar-ch-mountains-mid-img', { y: 0, opacity: 0.88, duration: 1.8, ease: 'power2.out' }, 3.0)

        // Stage 3: Foreground rocks & couple rise into frame (4.6 -> 7.2)
        .to('.ar-ch-rocks-img', { y: 0, opacity: 1, duration: 1.7, ease: 'power2.out' }, 4.6)
        .to('.ar-ch-couple-img', { y: 0, scale: 1, opacity: 1, duration: 1.8, ease: 'power2.out' }, 5.4)

        // Stage 4: Headline, tagline & CTAs arrive last (7.0 -> 9.6)
        .to('.ar-cinema-line-inner', { yPercent: 0, duration: 1.4, stagger: 0.35, ease: 'power3.out' }, 7.0)
        .to('.ar-cinema-fade', { y: 0, opacity: 1, duration: 1.2, stagger: 0.3, ease: 'power2.out' }, 8.1)

        // Multi-depth subtle parallax separation as the full scene completes (7.5 -> 10)
        .to(farMountainsRef.current, { y: -12, ease: 'none', duration: 2.5 }, 7.5)
        .to(midMountainsRef.current, { y: -22, ease: 'none', duration: 2.5 }, 7.5)
        .to([blossomLeftRef.current, blossomRightRef.current], { y: -32, ease: 'none', duration: 2.5 }, 7.5)
        .to(coupleRef.current, { y: -12, ease: 'none', duration: 2.5 }, 7.5)
        .to(rocksRef.current, { y: -14, ease: 'none', duration: 2.5 }, 7.5);

      // Gentle Blossom Branch Breeze Sway (GPU-accelerated)
      if (blossomLeftRef.current) {
        gsap.to('.ar-blossom-left-img', {
          rotate: 1.8,
          duration: 5.4,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
        });
      }

      if (blossomRightRef.current) {
        gsap.to('.ar-blossom-right-img', {
          rotate: -2,
          duration: 6.1,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
        });
      }
    }, heroRef);

    return () => ctx.revert();
  }, []);

  return (
    <section className="ar-cinema-hero" id="top" ref={heroRef}>
      {/* Layer 1: Soft blush-pink sky & atmospheric cloud texture (0.03x) */}
      <div className="ar-ch-layer ar-ch-sky" ref={bgRef} aria-hidden="true">
        <img
          src="/aura/hero-layers/sky-bg.webp"
          alt=""
          className="ar-ch-sky-img"
          loading="eager"
          decoding="async"
        />
        <div className="ar-ch-sky-wash" />
      </div>

      {/* Layer 2: Distant mountain silhouettes (0.10x) */}
      <div className="ar-ch-layer ar-ch-mountains-far" ref={farMountainsRef} aria-hidden="true">
        <img
          src="/aura/hero-layers/mountains-far.png"
          alt=""
          className="ar-ch-mountains-img"
          loading="eager"
          decoding="async"
        />
      </div>

      {/* Layer 3: Midground / foreground mountains (0.18x) */}
      <div className="ar-ch-layer ar-ch-mountains-mid" ref={midMountainsRef} aria-hidden="true">
        <img
          src="/aura/hero-layers/mountains-far.png"
          alt=""
          className="ar-ch-mountains-mid-img"
          loading="eager"
          decoding="async"
        />
      </div>

      {/* Layer 4: Cherry blossom branches (0.25x + breeze sway) */}
      <div className="ar-ch-layer ar-ch-blossom-left" ref={blossomLeftRef} aria-hidden="true">
        <img
          src="/aura/hero-layers/blossom-left.png"
          alt=""
          className="ar-blossom-left-img"
          loading="eager"
          decoding="async"
        />
      </div>

      <div className="ar-ch-layer ar-ch-blossom-right" ref={blossomRightRef} aria-hidden="true">
        <img
          src="/aura/hero-layers/blossom-right.png"
          alt=""
          className="ar-blossom-right-img"
          loading="eager"
          decoding="async"
        />
      </div>

      {/* Layer 5: Slow drifting individual transparent petals */}
      <div className="ar-ch-petals" aria-hidden="true">
        {DRIFT_PETALS.map((p, idx) => (
          <img
            key={idx}
            src={p.src}
            alt=""
            loading="lazy"
            decoding="async"
            className="ar-ch-petal"
            style={{
              left: p.left,
              top: p.top,
              width: `${p.size}px`,
              animationDuration: `${p.dur}s`,
              animationDelay: `${p.delay}s`,
            }}
          />
        ))}
      </div>

      {/* Layer 6: Isolated couple cutout (0.30x) */}
      <div className="ar-ch-layer ar-ch-couple" ref={coupleRef}>
        <img
          src="/aura/hero-layers/couple.png"
          alt="Couple sitting together overlooking blush mountains at sunset"
          className="ar-ch-couple-img"
          loading="eager"
          decoding="async"
        />
      </div>

      {/* Layer 7: Foreground rocky landscape with blossoms (0.40x) */}
      <div className="ar-ch-layer ar-ch-rocks" ref={rocksRef} aria-hidden="true">
        <img
          src="/aura/hero-layers/foreground-rocks.png"
          alt=""
          className="ar-ch-rocks-img"
          loading="eager"
          decoding="async"
        />
      </div>

      {/* Subtle bottom seam blend into page */}
      <div className="ar-ch-bottom-blend" aria-hidden="true" />

      {/* Miss Hearts interactive roaming welcome that talks to the user */}
      <div className="ar-ch-scroll-hint">
        <button
          type="button"
          className="ar-ch-roaming-mascot"
          onClick={handleMascotTap}
          aria-label="Talk to Miss Hearts"
        >
          <span className="ar-ch-roam-bubble" key={lineIndex}>
            <span className="ar-ch-roam-badge">Miss Hearts</span>
            <span className="ar-ch-roam-text">{WELCOME_LINES[lineIndex]}</span>
          </span>
          <span className="ar-ch-welcome-stage">
            <span className="ar-ch-welcome-halo" />
            <img
              src={
                welcomeWink
                  ? '/assets/super_like_icon_wink.png'
                  : '/assets/super_like_icon_normal.png'
              }
              alt="Miss Hearts"
              className="ar-ch-welcome-mascot"
              decoding="async"
            />
          </span>
        </button>

        <div className="ar-ch-welcome-copy" aria-hidden="true">
          <p className="ar-ch-welcome-sub">
            <span>Scroll to know more</span>
            <ChevronDown size={15} className="ar-ch-welcome-chevron" />
          </p>
        </div>
      </div>

      {/* Hero Editorial Content */}
      <div className="ar-container ar-ch-content-wrap">
        <div className="ar-ch-content" ref={contentRef}>
          <h1 className="ar-ch-title">
            <span className="ar-cinema-line-mask">
              <span className="ar-cinema-line-inner">Aura Dating</span>
            </span>
            <br />
            <span className="ar-cinema-line-mask">
              <span className="ar-cinema-line-inner ar-ch-title-subline">
                Your Cosmic Dating Companion.
              </span>
            </span>
          </h1>

          <p className="ar-ch-sub ar-cinema-fade">
            Where celestial alignment meets modern romance.
          </p>

          <div className="ar-ch-actions ar-cinema-fade">
            <button
              type="button"
              className="ar-btn ar-ch-btn-primary ar-btn-magnetic"
              onClick={onWaitlistClick}
            >
              <span>Join the Waitlist</span>
              <ArrowRight size={15} className="ar-btn-arrow" />
            </button>
            <button
              type="button"
              className="ar-btn ar-ch-btn-secondary ar-btn-magnetic"
              onClick={onDiscoverClick}
            >
              <span>Explore Aura</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
