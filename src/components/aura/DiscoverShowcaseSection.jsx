import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  MessageSquareHeart,
  RotateCcw,
  Compass,
  Orbit,
  Sparkles,
  Lock,
} from 'lucide-react';

const STAGE_ITEMS = [
  {
    id: 'prompts',
    num: '01',
    label: 'Discover Prompts',
    icon: MessageSquareHeart,
    detail: 'Every profile pairs photos with prompt answers and astrological match scores.',
    src: '/aura/app_screens/real_prompts_dual_cards.webp',
    alt: 'Aura profile prompt cards screen',
  },
  {
    id: 'rewind',
    num: '02',
    label: 'Rewind & Filters',
    icon: RotateCcw,
    detail: 'Tap Rewind to revisit passes, or filter by age, distance, and horoscope compatibility.',
    src: '/aura/app_screens/real_rewind_filters.webp',
    alt: 'Aura rewind and horoscope filter controls',
  },
  {
    id: 'birthchart',
    num: '03',
    label: 'Birth Chart',
    icon: Compass,
    detail: 'Explore your Vedic Sun, Moon sign, Western Sun, and Rising Sign & Life Houses.',
    src: '/aura/app_screens/real_birthchart_signs.webp',
    alt: 'Aura Vedic and Western birth chart screen',
  },
  {
    id: 'synastry',
    num: '04',
    label: '36-Guna Synastry',
    icon: Orbit,
    detail: 'See Ashtakoot Milan scores, planetary aspects, and Mulank birth root compatibility.',
    src: '/aura/app_screens/real_synastry_veronica.webp',
    alt: 'Aura compatibility synastry report screen',
  },
  {
    id: 'misshearts',
    num: '05',
    label: 'Miss Hearts AI',
    icon: Sparkles,
    detail: 'Your 24/7 AI dating helper for clever opening lines, fun date ideas, and match advice.',
    src: '/aura/app_screens/real_miss_hearts_ai.webp',
    alt: 'Miss Hearts 24/7 AI dating helper inside Aura',
  },
  {
    id: 'chat',
    num: '06',
    label: 'Encrypted Chat',
    icon: Lock,
    detail: 'End-to-end encrypted conversations with your compatibility report one tap away.',
    src: '/aura/app_screens/real_chat_veronica.webp',
    alt: 'Aura end-to-end encrypted chat screen',
  },
];

export default function DiscoverShowcaseSection() {
  const sectionRef = useRef(null);
  const touchStartX = useRef(0);
  const hasAutoAdvancedOutRef = useRef(false);
  const exitScrollRef = useRef({ rafId: 0, active: false });
  const [activeIdx, setActiveIdx] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [inView, setInView] = useState(false);
  const [viewportW, setViewportW] = useState(() =>
    typeof window === 'undefined' ? 1280 : window.innerWidth
  );

  useEffect(() => {
    const onResize = () => setViewportW(window.innerWidth);
    window.addEventListener('resize', onResize, { passive: true });
    return () => window.removeEventListener('resize', onResize);
  }, []);

  // Cancel auto-exit scroll if user scrolls manually
  useEffect(() => {
    const cancelExit = () => {
      if (exitScrollRef.current.rafId) {
        window.cancelAnimationFrame(exitScrollRef.current.rafId);
        exitScrollRef.current.rafId = 0;
      }
      exitScrollRef.current.active = false;
    };
    window.addEventListener('wheel', cancelExit, { passive: true });
    window.addEventListener('touchstart', cancelExit, { passive: true });
    return () => {
      cancelExit();
      window.removeEventListener('wheel', cancelExit);
      window.removeEventListener('touchstart', cancelExit);
    };
  }, []);

  // Track when Inside Aura is visible so auto-play runs while viewing
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return undefined;
    const observer = new IntersectionObserver(
      (entries) => setInView(entries.some((e) => e.isIntersecting)),
      { threshold: 0.25 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Automatic smooth loop across all 6 screens; after the last screenshot (06/06), smoothly scroll to the next screen
  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !inView || isPaused) return undefined;

    const timer = window.setTimeout(() => {
      if (activeIdx < STAGE_ITEMS.length - 1) {
        setActiveIdx((prev) => prev + 1);
      } else if (!hasAutoAdvancedOutRef.current) {
        hasAutoAdvancedOutRef.current = true;
        const nextEl = document.getElementById('editorial-notes') || document.getElementById('compatibility');
        if (!nextEl) return;
        const fromY = window.scrollY;
        const toY = Math.round(nextEl.getBoundingClientRect().top + window.scrollY - 60);
        if (toY <= fromY + 24) return;

        const duration = 1450;
        const startTime = performance.now();
        exitScrollRef.current.active = true;

        const step = (now) => {
          if (!exitScrollRef.current.active) return;
          const t = Math.min(1, (now - startTime) / duration);
          const eased = -(Math.cos(Math.PI * t) - 1) / 2;
          window.scrollTo({
            top: Math.round(fromY + (toY - fromY) * eased),
            behavior: 'instant',
          });
          if (t < 1) {
            exitScrollRef.current.rafId = window.requestAnimationFrame(step);
          } else {
            exitScrollRef.current.active = false;
            exitScrollRef.current.rafId = 0;
            // Hand off to CinematicDirector to continue the 3.5s-per-screen flow all the way to Waitlist
            window.dispatchEvent(new CustomEvent('aura:auto-flow-continue'));
          }
        };

        exitScrollRef.current.rafId = window.requestAnimationFrame(step);
      } else {
        setActiveIdx(0);
      }
    }, 1300);

    return () => window.clearTimeout(timer);
  }, [activeIdx, inView, isPaused]);

  const jumpTo = (idx) => {
    setActiveIdx(idx);
  };

  const holdPause = () => setIsPaused(true);
  const releasePause = () => setIsPaused(false);

  const activeItem = STAGE_ITEMS[activeIdx];
  const ActiveIcon = activeItem.icon;

  return (
    <section className="ar-theater-section" id="discover" ref={sectionRef}>
      <div className="ar-container ar-theater-wrap">
        <div className="ar-theater-head">
          <div>
            <h2 className="ar-h2">Inside Aura.</h2>
            <p className="ar-sub" style={{ marginTop: '6px' }}>
              Birth charts, astrological match scores, prompts, and Miss Hearts.
            </p>
          </div>

          <div className="ar-theater-counter">
            <span className="ar-theater-act">
              {isPaused ? 'Paused · ' : ''}
              {activeItem.num} / 0{STAGE_ITEMS.length}
            </span>
            <div className="ar-theater-rail">
              <div
                className="ar-theater-rail-fill"
                style={{
                  transform: `scaleX(${(activeIdx + 1) / STAGE_ITEMS.length})`,
                }}
              />
            </div>
          </div>
        </div>

        {/* 3D Theatrical Carousel Stage — auto-advances, click/hold to pause */}
        <div
          className="ar-theater-stage"
          onPointerDown={holdPause}
          onPointerUp={releasePause}
          onPointerCancel={releasePause}
          onTouchStart={(e) => {
            holdPause();
            touchStartX.current = e.touches[0]?.clientX || 0;
          }}
          onTouchEnd={(e) => {
            releasePause();
            const dx = (e.changedTouches[0]?.clientX || 0) - touchStartX.current;
            if (Math.abs(dx) > 40) {
              if (dx < 0) jumpTo((activeIdx + 1) % STAGE_ITEMS.length);
              if (dx > 0) jumpTo((activeIdx - 1 + STAGE_ITEMS.length) % STAGE_ITEMS.length);
            }
          }}
        >
          {STAGE_ITEMS.map((item, idx) => {
            const offset = idx - activeIdx;
            const abs = Math.abs(offset);
            const isSmall = viewportW < 640;
            const isTablet = viewportW >= 640 && viewportW < 1024;
            const visible = isSmall ? abs <= 1 : abs <= 2;

            const stepX = isSmall ? 148 : isTablet ? 195 : 235;
            const edgePad = isSmall ? 8 : 22;
            const x = offset === 0 ? 0 : offset * stepX + (offset > 0 ? edgePad : -edgePad);
            const scale = offset === 0 ? 1 : abs === 1 ? (isSmall ? 0.78 : 0.8) : 0.64;
            const rotateY = offset === 0 ? 0 : offset > 0 ? -24 - abs * 6 : 24 + abs * 6;
            const opacity = !visible ? 0 : offset === 0 ? 1 : abs === 1 ? (isSmall ? 0.55 : 0.72) : 0.28;
            const zIndex = 10 - abs * 2;

            return (
              <motion.button
                key={item.id}
                type="button"
                className={`ar-theater-phone ${offset === 0 ? 'is-center' : ''}`}
                onClick={() => jumpTo(idx)}
                aria-label={`Inspect ${item.label}`}
                animate={{
                  x,
                  scale,
                  rotateY,
                  opacity,
                  y: offset === 0 ? -6 : abs * 14,
                }}
                transition={{ type: 'spring', stiffness: 260, damping: 28 }}
                style={{ zIndex, pointerEvents: visible ? 'auto' : 'none' }}
              >
                <img src={item.src} alt={item.alt} loading="lazy" draggable="false" />
                {offset === 0 && <span className="ar-theater-glow" aria-hidden="true" />}
              </motion.button>
            );
          })}
        </div>

        {/* Spotlight Caption + Interactive Feature Switcher */}
        <div className="ar-theater-footer">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeItem.id}
              className="ar-reel-detail-bar ar-theater-caption"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            >
              <span className="ar-reel-detail-badge">
                <ActiveIcon size={15} />
              </span>
              <p className="ar-reel-detail-text">
                <strong>{activeItem.label}:</strong> {activeItem.detail}
              </p>
            </motion.div>
          </AnimatePresence>

          <div className="ar-reel-pills ar-theater-pills" role="tablist" aria-label="Inside Aura features">
            {STAGE_ITEMS.map((item, idx) => {
              const Icon = item.icon;
              const isActive = idx === activeIdx;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  className={`ar-reel-tab ${isActive ? 'is-active' : ''}`}
                  onClick={() => jumpTo(idx)}
                >
                  <Icon size={13} />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
