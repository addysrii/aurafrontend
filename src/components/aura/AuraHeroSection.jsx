import React, { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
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
  const fallingFlowerRef = useRef(null);
  const coupleRef = useRef(null);
  const rocksRef = useRef(null);
  const contentRef = useRef(null);

  const [welcomeWink, setWelcomeWink] = useState(false);
  const [lineIndex, setLineIndex] = useState(0);
  const [targetMs] = useState(() => new Date(LAUNCH_TARGET_ISO).getTime());
  const [countdown, setCountdown] = useState(() => getCountdownParts(targetMs));
  const autoScrollRef = useRef({ rafId: 0, timerId: 0, active: false });
  const scrollTriggerRef = useRef(null);
  const branchDropStartedRef = useRef(false);
  const flowerJourneyRef = useRef({ active: false, startScrollY: 0, anchorX: 0, anchorY: 0 });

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

  const detachFlowerForManualScroll = useCallback(() => {
    if (branchDropStartedRef.current) return;
    branchDropStartedRef.current = true;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const branchRect = blossomRightRef.current?.getBoundingClientRect();
    const flowerHalf = (fallingFlowerRef.current?.offsetWidth || 44) / 2;

    const startX = branchRect
      ? branchRect.left + branchRect.width * 0.631 - flowerHalf
      : vw * 0.84;
    const startY = branchRect
      ? branchRect.top + branchRect.height * 0.319 - flowerHalf
      : Math.min(140, vh * 0.16);

    if (blossomRightRef.current) {
      const recoil = gsap.timeline();
      recoil
        .to(blossomRightRef.current, { y: 4, rotate: -2.2, duration: 0.14, ease: 'power2.in' })
        .to(blossomRightRef.current, { y: -5, rotate: 2.6, duration: 0.24, ease: 'power2.out' })
        .to(blossomRightRef.current, { y: 0, rotate: 0, duration: 0.42, ease: 'elastic.out(1, 0.5)' });
    }

    if (fallingFlowerRef.current) {
      gsap.set(fallingFlowerRef.current, {
        x: startX,
        y: startY,
        scale: 0.9,
        rotate: 0,
        opacity: 1,
      });
    }

    // Activate continuous full-page scroll-driven falling immediately so manual scrolling always has the flower!
    flowerJourneyRef.current = {
      active: true,
      startScrollY: window.scrollY,
      anchorX: startX,
      anchorY: startY,
    };
  }, []);

  const startBranchDropAndScroll = useCallback(() => {
    if (branchDropStartedRef.current) return;
    branchDropStartedRef.current = true;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const nextSection = document.getElementById('editorial-question');
    if (!nextSection) return;
    const fromY = window.scrollY;
    const toY = Math.round(nextSection.getBoundingClientRect().top + window.scrollY - 56);
    const totalDelta = toY - fromY;
    if (totalDelta <= 24) return;

    // 1. Measure the EXACT pixel location of the blossom on the right branch so it breaks off from the real twig
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const branchRect = blossomRightRef.current?.getBoundingClientRect();
    const flowerHalf = (fallingFlowerRef.current?.offsetWidth || 44) / 2;

    const startX = branchRect
      ? branchRect.left + branchRect.width * 0.631 - flowerHalf
      : vw * 0.84;
    const startY = branchRect
      ? branchRect.top + branchRect.height * 0.319 - flowerHalf
      : Math.min(140, vh * 0.16);
    const endX = vw * 0.08;
    const endY = vh * 0.84;

    // 2. Subtle organic twig recoil bounce as the flower snaps off the right branch
    if (blossomRightRef.current) {
      const recoil = gsap.timeline();
      recoil
        .to(blossomRightRef.current, { y: 4, rotate: -2.2, duration: 0.14, ease: 'power2.in' })
        .to(blossomRightRef.current, { y: -5, rotate: 2.6, duration: 0.24, ease: 'power2.out' })
        .to(blossomRightRef.current, { y: 0, rotate: 0, duration: 0.42, ease: 'elastic.out(1, 0.5)' });
    }

    // 3. Smooth slow flow: broken blossom dips briefly, catches the breeze, and flutters diagonally to bottom-left
    //    while the screen scrolls smoothly down with it into the Question screen
    const dropDuration = 2850;
    const startTime = performance.now();
    autoScrollRef.current.active = true;

    if (fallingFlowerRef.current) {
      gsap.set(fallingFlowerRef.current, {
        x: startX,
        y: startY,
        scale: 0.88,
        rotate: 0,
        opacity: 1,
      });
    }

    const stepDown = (now) => {
      if (!autoScrollRef.current.active) return;
      const p = Math.min(1, (now - startTime) / dropDuration);
      const eased = -(Math.cos(Math.PI * p) - 1) / 2;
      const dy = totalDelta * eased;

      window.scrollTo({
        top: Math.round(fromY + dy),
        behavior: 'instant',
      });

      if (fallingFlowerRef.current) {
        // Initial snap-drop (first 12%), then breeze-swept diagonal flutter across the screen to the left
        // Notice: NO fadeOut — the blossom stays alive and keeps falling across the ENTIRE website!
        const snapDrop = p < 0.12 ? (p / 0.12) * 16 : 16;
        const glideP = Math.max(0, (p - 0.06) / 0.94);
        const glideEase = -(Math.cos(Math.PI * glideP) - 1) / 2;
        const fx = startX + (endX - startX) * glideEase + Math.sin(glideP * Math.PI * 3) * 28;
        const fy = startY + snapDrop + (endY - startY - snapDrop) * glideEase + Math.cos(glideP * Math.PI * 2.5) * 14;
        gsap.set(fallingFlowerRef.current, {
          x: fx,
          y: fy,
          scale: 0.88 + Math.sin(p * Math.PI) * 0.24,
          rotate: glideP * -210 + Math.sin(glideP * Math.PI * 4) * 16,
          opacity: 1,
        });
      }

      ScrollTrigger.update();

      if (p < 1) {
        autoScrollRef.current.rafId = window.requestAnimationFrame(stepDown);
      } else {
        autoScrollRef.current.active = false;
        autoScrollRef.current.rafId = 0;
        // Hand off seamlessly to continuous full-page falling tied to the entire website scroll
        flowerJourneyRef.current = {
          active: true,
          startScrollY: window.scrollY,
          anchorX: endX,
          anchorY: endY,
        };
      }
    };

    autoScrollRef.current.rafId = window.requestAnimationFrame(stepDown);
  }, []);

  // Continuous full-page falling blossom once detached: keeps falling & weaving gently across the entire website
  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return undefined;

    let rafId = 0;
    let smoothY = window.scrollY;
    let driftTime = 0;

    const tick = () => {
      driftTime += 0.018;
      smoothY += (window.scrollY - smoothY) * 0.1;

      const journey = flowerJourneyRef.current;
      const el = fallingFlowerRef.current;

      if (journey.active && el && !autoScrollRef.current.active) {
        const vw = window.innerWidth;
        const vh = window.innerHeight;
        const maxScroll = Math.max(1, document.documentElement.scrollHeight - vh);
        const span = Math.max(1, maxScroll - journey.startScrollY);
        const prog = Math.max(0, Math.min(1, (smoothY - journey.startScrollY) / span));

        // Alternate gracefully between the outer left side and outer right side as you scroll down
        const wave = prog * Math.PI * 5;
        const sideFactor = Math.tanh(-Math.cos(wave) * 4.5); // hugs -1 (left edge) and +1 (right edge)
        const edgeMargin = vw < 640 ? 14 : Math.min(vw * 0.045, 52);
        const flowerW = vw < 640 ? 38 : 50;
        const halfSpan = vw * 0.5 - edgeMargin - flowerW * 0.5;
        const sideX = vw * 0.5 - flowerW * 0.5 + sideFactor * halfSpan;
        const swayX = Math.sin(driftTime * 1.3) * (vw < 640 ? 5 : 10);
        const y = vh * (0.2 + prog * 0.6) + Math.cos(driftTime) * 10;
        const rot = -210 - prog * 960 + Math.sin(driftTime * 1.8) * 18;
        const fadeEnd = prog > 0.96 ? (1 - prog) / 0.04 : 1;

        // Smooth blend from the exact landing spot (anchorX, anchorY) into the alternating left/right sides
        const blend = Math.min(1, prog / 0.08);
        const x = journey.anchorX + (sideX - journey.anchorX) * blend + swayX;
        const blendedY = journey.anchorY + (y - journey.anchorY) * blend;

        gsap.set(el, {
          x,
          y: blendedY,
          scale: 0.96 + Math.sin(prog * Math.PI * 4) * 0.1,
          rotate: rot,
          opacity: fadeEnd,
        });
      }

      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, []);

  const triggerAutoReveal = useCallback(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    cancelAutoScroll();
    const st = scrollTriggerRef.current;
    const heroCompleteY = st ? Math.round(st.start + (st.end - st.start) * 0.99) : 1400;
    const startY = window.scrollY;
    if (startY >= heroCompleteY - 24) return;

    const duration = window.innerWidth <= 640 ? 1850 : 2400;
    const startTime = performance.now();
    autoScrollRef.current.active = true;

    const step = (now) => {
      if (!autoScrollRef.current.active) return;
      const elapsed = now - startTime;
      const t = Math.min(1, elapsed / duration);
      // Silky continuous sine ease-in-out with zero pauses
      const eased = -(Math.cos(Math.PI * t) - 1) / 2;
      window.scrollTo({
        top: Math.round(startY + (heroCompleteY - startY) * eased),
        behavior: 'instant',
      });
      ScrollTrigger.update();

      if (t < 1) {
        autoScrollRef.current.rafId = window.requestAnimationFrame(step);
      } else {
        autoScrollRef.current.active = false;
        autoScrollRef.current.rafId = 0;
        // As soon as parallax completes, drop the right flower branch in a slow flow & scroll down with it
        autoScrollRef.current.timerId = window.setTimeout(() => {
          startBranchDropAndScroll();
        }, 700);
      }
    };

    autoScrollRef.current.rafId = window.requestAnimationFrame(step);
  }, [cancelAutoScroll, startBranchDropAndScroll]);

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

    // Wait 2 seconds for user to scroll before starting smooth auto-reveal
    autoScrollRef.current.timerId = window.setTimeout(() => {
      if (window.scrollY < 40) {
        triggerAutoReveal();
      }
    }, 2000);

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
      gsap.set(bgRef.current, { scale: 1.18, transformOrigin: 'center center' });
      gsap.set('.ar-blossom-left-img', { x: -75, scale: 0.9, transformOrigin: 'top left' });
      gsap.set('.ar-blossom-right-img', { x: 75, scale: 0.9, transformOrigin: 'top right' });
      gsap.set('.ar-ch-mountains-near-img', { y: 70, scale: 0.92, transformOrigin: 'bottom center' });
      gsap.set('.ar-ch-rocks-img', { y: 85, scale: 0.9, transformOrigin: 'bottom center' });
      gsap.set('.ar-ch-couple-img', { y: 55, scale: 0.9, transformOrigin: 'bottom center' });
      gsap.set('.ar-cinema-line-inner', { yPercent: 115, opacity: 1 });
      gsap.set('.ar-cinema-fade', { y: 24 });

      const isMobile = window.innerWidth <= 640;

      // Pinned Scroll-Scrubbed Sequence:
      // 1. Branches & flowers -> 2. Mountains -> 3. Rocks, Wildflowers & Couple -> 4. Headline & CTAs
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: heroRef.current,
          start: isMobile ? 'top top+=60' : 'top top+=66',
          end: isMobile ? '+=820' : '+=1450',
          pin: true,
          anticipatePin: 1,
          scrub: isMobile ? 0.35 : 0.45,
          onUpdate: (self) => {
            // If user manually scrolls past hero completion, immediately detach the flower so it falls with their scroll
            if (self.progress >= 0.92 && !branchDropStartedRef.current && !autoScrollRef.current.active) {
              detachFlowerForManualScroll();
            }
            // Reset flower cleanly if user scrolls back near the top
            if (self.progress < 0.3 && branchDropStartedRef.current) {
              branchDropStartedRef.current = false;
              flowerJourneyRef.current.active = false;
              if (fallingFlowerRef.current) {
                gsap.set(fallingFlowerRef.current, { opacity: 0 });
              }
            }
          },
        },
      });
      scrollTriggerRef.current = tl.scrollTrigger;

      // Dolly-zoom parallax: sky slowly zooms OUT while foreground layers zoom IN
      tl.to(bgRef.current, { y: 26, scale: 1.0, ease: 'none', duration: 9.5 }, 0)
        // Miss Hearts welcome overlay zooms out & disables clicks as user begins scrolling
        .to(
          '.ar-ch-scroll-hint',
          { autoAlpha: 0, y: -48, scale: 1.12, duration: 0.9, ease: 'power2.in' },
          0
        )
        .set(['.ar-ch-roaming-mascot', '.ar-ch-welcome-trigger'], { pointerEvents: 'none' }, 0.35)

        // Stage 1: Branches & drifting petals glide & zoom in (0.2 -> 2.4)
        .to('.ar-blossom-left-img', { x: 0, scale: 1.04, opacity: 1, duration: 1.5, ease: 'power2.out' }, 0.2)
        .to('.ar-blossom-right-img', { x: 0, scale: 1.04, opacity: 1, duration: 1.5, ease: 'power2.out' }, 0.7)
        .to('.ar-ch-petals', { opacity: 1, duration: 1.2 }, 1.2)

        // Stage 2: Sunlit craggy mountain range rises & zooms into view (2.2 -> 4.6)
        .to('.ar-ch-mountains-near-img', { y: 0, scale: 1.03, opacity: 1, duration: 1.9, ease: 'power2.out' }, 2.2)

        // Stage 3: Foreground rock terrace & couple zoom in smoothly (4.5 -> 7.0)
        .to('.ar-ch-rocks-img', { y: 0, scale: 1.04, opacity: 1, duration: 1.6, ease: 'power2.out' }, 4.5)
        .to('.ar-ch-couple-img', { y: 0, scale: 1.03, opacity: 1, duration: 1.7, ease: 'power2.out' }, 5.2)

        // Stage 4: Headline, tagline & CTAs arrive (6.8 -> 9.2)
        .to('.ar-cinema-line-inner', { yPercent: 0, duration: 1.4, stagger: 0.32, ease: 'power3.out' }, 6.8)
        .to('.ar-cinema-fade', { y: 0, opacity: 1, duration: 1.2, stagger: 0.28, ease: 'power2.out' }, 7.8);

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
  }, [detachFlowerForManualScroll]);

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

      {/* Exact matching blossom cropped from the right branch — portaled to body so it is never clipped or hidden behind navbar */}
      {typeof document !== 'undefined' &&
        createPortal(
          <img
            ref={fallingFlowerRef}
            src="/aura/hero-layers/single-blossom.webp"
            alt=""
            aria-hidden="true"
            className="ar-ch-falling-flower"
            loading="eager"
            decoding="async"
          />,
          document.body
        )}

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

        <div className="ar-ch-coming-soon" aria-label="Aura Dating App Coming Soon Countdown">
          <div className="ar-ch-coming-heading">Aura Dating App — Coming Soon</div>
          <span className="ar-ch-coming-kicker">Launching December 16, 2026 · iOS &amp; Android</span>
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
