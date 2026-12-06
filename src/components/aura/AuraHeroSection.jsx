import React, { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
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

// Aura Dating launch date: 16 December 2026 (IST)
const LAUNCH_TARGET_ISO = '2026-12-16T00:00:00+05:30';

function getCountdownParts(targetMs) {
  const diff = Math.max(0, targetMs - Date.now());
  const totalSeconds = Math.floor(diff / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;
  return {
    days: String(days).padStart(2, '0'),
    hours: String(hours).padStart(2, '0'),
    minutes: String(minutes).padStart(2, '0'),
    seconds: String(seconds).padStart(2, '0'),
  };
}

export default function AuraHeroSection({ onDiscoverClick, onWaitlistClick }) {
  const heroRef = useRef(null);
  const bgRef = useRef(null);
  const nearMountainsRef = useRef(null);
  const blossomLeftRef = useRef(null);
  const blossomRightRef = useRef(null);
  const coupleRef = useRef(null);
  const rocksRef = useRef(null);
  const contentRef = useRef(null);

  const [welcomeWink, setWelcomeWink] = useState(false);
  const [lineIndex, setLineIndex] = useState(0);
  const [targetMs] = useState(() => new Date(LAUNCH_TARGET_ISO).getTime());
  const [countdown, setCountdown] = useState(() => getCountdownParts(targetMs));
  const autoScrollRef = useRef({ rafId: 0, timerId: 0, active: false });
  const scrollTriggerRef = useRef(null);

  useEffect(() => {
    const tick = window.setInterval(() => {
      setCountdown(getCountdownParts(targetMs));
    }, 1000);
    return () => window.clearInterval(tick);
  }, [targetMs]);

  // Eagerly decode critical hero images so scroll layers appear with zero pop-in
  useEffect(() => {
    const urls = [
      '/assets/super_like_icon_wink.webp',
      '/aura/hero-layers/blossom-left.webp',
      '/aura/hero-layers/blossom-right.webp',
      '/aura/hero-layers/mountains-near.webp',
      '/aura/hero-layers/foreground-rocks.webp',
      '/aura/hero-layers/couple.webp',
    ];
    urls.forEach((src) => {
      const img = new Image();
      img.decoding = 'async';
      img.src = src;
    });
  }, []);

  const cancelAutoScroll = useCallback(() => {
    const state = autoScrollRef.current;
    if (state.timerId) {
      window.clearTimeout(state.timerId);
      state.timerId = 0;
    }
    if (state.rafId) {
      window.cancelAnimationFrame(state.rafId);
      state.rafId = 0;
    }
    state.active = false;
  }, []);

  const triggerAutoReveal = useCallback(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    cancelAutoScroll();
    const st = scrollTriggerRef.current;
    const targetY = st ? Math.round(st.start + (st.end - st.start) * 0.99) : 2180;
    const startY = window.scrollY;
    if (startY >= targetY - 24) return;

    const duration = 3400;
    const startTime = performance.now();
    autoScrollRef.current.active = true;

    const step = (now) => {
      if (!autoScrollRef.current.active) return;
      const elapsed = now - startTime;
      const t = Math.min(1, elapsed / duration);
      // Silky continuous sine ease-in-out with zero pauses
      const eased = -(Math.cos(Math.PI * t) - 1) / 2;
      window.scrollTo({
        top: Math.round(startY + (targetY - startY) * eased),
        behavior: 'instant',
      });

      if (t < 1) {
        autoScrollRef.current.rafId = window.requestAnimationFrame(step);
      } else {
        autoScrollRef.current.active = false;
        autoScrollRef.current.rafId = 0;
      }
    };

    autoScrollRef.current.rafId = window.requestAnimationFrame(step);
  }, [cancelAutoScroll]);

  // Auto-play the hero scroll reveal if a visitor hasn't scrolled after landing
  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || window.location.hash) return;

    const onUserIntent = () => cancelAutoScroll();
    const onKeyDown = (e) => {
      if (['ArrowDown', 'ArrowUp', 'PageDown', 'PageUp', 'Space', ' '].includes(e.key)) {
        cancelAutoScroll();
      }
    };

    window.addEventListener('wheel', onUserIntent, { passive: true });
    window.addEventListener('touchstart', onUserIntent, { passive: true });
    window.addEventListener('keydown', onKeyDown);

    // Wait 5 seconds for user to scroll before starting smooth auto-reveal
    autoScrollRef.current.timerId = window.setTimeout(() => {
      if (window.scrollY < 40) {
        triggerAutoReveal();
      }
    }, 5000);

    return () => {
      cancelAutoScroll();
      window.removeEventListener('wheel', onUserIntent);
      window.removeEventListener('touchstart', onUserIntent);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [cancelAutoScroll, triggerAutoReveal]);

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

  useLayoutEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !heroRef.current) return;

    const ctx = gsap.context(() => {
      // Initial hidden states before first paint (prevents initial flash)
      gsap.set(
        [
          '.ar-blossom-left-img',
          '.ar-blossom-right-img',
          '.ar-ch-petals',
          '.ar-ch-mountains-near-img',
          '.ar-ch-rocks-img',
          '.ar-ch-couple-img',
          '.ar-cinema-fade',
        ],
        { opacity: 0 }
      );
      gsap.set('.ar-blossom-left-img', { x: -75 });
      gsap.set('.ar-blossom-right-img', { x: 75 });
      gsap.set('.ar-ch-mountains-near-img', { y: 70 });
      gsap.set('.ar-ch-rocks-img', { y: 85 });
      gsap.set('.ar-ch-couple-img', { y: 55, scale: 0.96 });
      gsap.set('.ar-cinema-line-inner', { yPercent: 115, opacity: 1 });
      gsap.set('.ar-cinema-fade', { y: 24 });

      // Pinned Scroll-Scrubbed Sequence:
      // 1. Branches & flowers -> 2. Mountains -> 3. Rocks, Wildflowers & Couple -> 4. Headline & CTAs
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
      scrollTriggerRef.current = tl.scrollTrigger;

      // Subtle atmospheric sky drift throughout the entire pinned scroll (0.03x)
      tl.to(bgRef.current, { y: 26, ease: 'none', duration: 10 }, 0)
        // Miss Hearts welcome overlay swoops out & disables clicks as user begins scrolling
        .to(
          '.ar-ch-scroll-hint',
          { autoAlpha: 0, y: -48, scale: 0.94, duration: 0.85, ease: 'power2.in' },
          0
        )
        .set(['.ar-ch-roaming-mascot', '.ar-ch-welcome-trigger'], { pointerEvents: 'none' }, 0.35)

        // Stage 1: Branches & drifting petals glide in (0.2 -> 2.4)
        .to('.ar-blossom-left-img', { x: 0, opacity: 1, duration: 1.5, ease: 'power2.out' }, 0.2)
        .to('.ar-blossom-right-img', { x: 0, opacity: 1, duration: 1.5, ease: 'power2.out' }, 0.7)
        .to('.ar-ch-petals', { opacity: 1, duration: 1.2 }, 1.2)

        // Stage 2: Sunlit craggy mountain range rises into view (2.2 -> 4.6)
        .to('.ar-ch-mountains-near-img', { y: 0, opacity: 1, duration: 1.9, ease: 'power2.out' }, 2.2)

        // Stage 3: Foreground rock terrace & couple enter (4.5 -> 7.0)
        .to('.ar-ch-rocks-img', { y: 0, opacity: 1, duration: 1.6, ease: 'power2.out' }, 4.5)
        .to('.ar-ch-couple-img', { y: 0, scale: 1, opacity: 1, duration: 1.7, ease: 'power2.out' }, 5.2)

        // Stage 4: Headline, tagline & CTAs arrive last (7.0 -> 9.6)
        .to('.ar-cinema-line-inner', { yPercent: 0, duration: 1.4, stagger: 0.35, ease: 'power3.out' }, 7.0)
        .to('.ar-cinema-fade', { y: 0, opacity: 1, duration: 1.2, stagger: 0.3, ease: 'power2.out' }, 8.1)

        // Multi-depth subtle parallax separation as the full scene completes (7.5 -> 10)
        .to(nearMountainsRef.current, { y: -22, ease: 'none', duration: 2.5 }, 7.5)
        .to([blossomLeftRef.current, blossomRightRef.current], { y: -28, ease: 'none', duration: 2.5 }, 7.5)
        .to(coupleRef.current, { y: -14, ease: 'none', duration: 2.5 }, 7.5)
        .to(rocksRef.current, { y: -14, ease: 'none', duration: 2.5 }, 7.5);

      // Gentle Blossom Branch Breeze Sway (GPU-accelerated)
      if (blossomLeftRef.current) {
        gsap.to('.ar-blossom-left-img', {
          rotate: 1.6,
          duration: 5.4,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
        });
      }

      if (blossomRightRef.current) {
        gsap.to('.ar-blossom-right-img', {
          rotate: -1.8,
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
      {/* Layer 1: Golden-Hour Sunset Sky (0.03x) */}
      <div className="ar-ch-layer ar-ch-sky" ref={bgRef} aria-hidden="true">
        <img
          src="/aura/hero-layers/sky-bg.webp"
          alt=""
          className="ar-ch-sky-img"
          fetchPriority="high"
        />
        <div className="ar-ch-sky-wash" />
      </div>

      {/* Layer 2: Sunlit Craggy Forested Mountain Range (0.18x) */}
      <div className="ar-ch-layer ar-ch-mountains-near" ref={nearMountainsRef} aria-hidden="true">
        <img
          src="/aura/hero-layers/mountains-near.webp"
          alt=""
          className="ar-ch-mountains-near-img"
          loading="eager"
          decoding="async"
        />
      </div>

      {/* Layer 5: Sunlit Cherry Blossom Branches (0.25x + breeze sway) */}
      <div className="ar-ch-layer ar-ch-blossom-left" ref={blossomLeftRef} aria-hidden="true">
        <img
          src="/aura/hero-layers/blossom-left.webp"
          alt=""
          className="ar-blossom-left-img"
          loading="eager"
          decoding="async"
        />
      </div>

      <div className="ar-ch-layer ar-ch-blossom-right" ref={blossomRightRef} aria-hidden="true">
        <img
          src="/aura/hero-layers/blossom-right.webp"
          alt=""
          className="ar-blossom-right-img"
          loading="eager"
          decoding="async"
        />
      </div>

      {/* Layer 6: Slow Drifting Petals */}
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

      {/* Layer 7: Isolated Couple Cutout (0.30x) */}
      <div className="ar-ch-layer ar-ch-couple" ref={coupleRef} aria-hidden="true">
        <img
          src="/aura/hero-layers/couple.webp"
          alt=""
          className="ar-ch-couple-img"
          loading="eager"
          decoding="async"
        />
      </div>

      {/* Layer 6: Sunlit Foreground Rock Terrace & Wildflowers (0.38x) */}
      <div className="ar-ch-layer ar-ch-rocks" ref={rocksRef} aria-hidden="true">
        <img
          src="/aura/hero-layers/foreground-rocks.webp"
          alt=""
          className="ar-ch-rocks-img"
          loading="eager"
          decoding="async"
        />
      </div>

      {/* Subtle bottom seam blend */}
      <div className="ar-ch-bottom-blend" aria-hidden="true" />

      {/* Miss Hearts interactive welcome prompt that swoops away on scroll */}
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
                  ? '/assets/super_like_icon_wink.webp'
                  : '/assets/super_like_icon_normal.webp'
              }
              alt="Miss Hearts"
              className="ar-ch-welcome-mascot"
              fetchPriority="high"
              decoding="async"
            />
          </span>
        </button>

        <div className="ar-ch-coming-soon" aria-label="Aura Dating Coming Soon Countdown">
          <span className="ar-ch-coming-kicker">Coming Soon</span>
          <div className="ar-ch-timer-grid">
            <div className="ar-ch-timer-unit">
              <span className="ar-ch-timer-val">{countdown.days}</span>
              <span className="ar-ch-timer-lbl">Days</span>
            </div>
            <span className="ar-ch-timer-sep" aria-hidden="true">:</span>
            <div className="ar-ch-timer-unit">
              <span className="ar-ch-timer-val">{countdown.hours}</span>
              <span className="ar-ch-timer-lbl">Hours</span>
            </div>
            <span className="ar-ch-timer-sep" aria-hidden="true">:</span>
            <div className="ar-ch-timer-unit">
              <span className="ar-ch-timer-val">{countdown.minutes}</span>
              <span className="ar-ch-timer-lbl">Mins</span>
            </div>
            <span className="ar-ch-timer-sep" aria-hidden="true">:</span>
            <div className="ar-ch-timer-unit">
              <span className="ar-ch-timer-val">{countdown.seconds}</span>
              <span className="ar-ch-timer-lbl">Secs</span>
            </div>
          </div>
        </div>

        <div className="ar-ch-welcome-copy">
          <button
            type="button"
            className="ar-ch-welcome-sub ar-ch-welcome-trigger"
            onClick={triggerAutoReveal}
          >
            <span>Scroll to know more</span>
            <ChevronDown size={15} className="ar-ch-welcome-chevron" />
          </button>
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
