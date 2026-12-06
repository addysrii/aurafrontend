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
  const rowRefs = useRef([]);
  const [activeIdx, setActiveIdx] = useState(0);
  const [direction, setDirection] = useState(1);

  const selectIndex = (nextIdx) => {
    setActiveIdx((prev) => {
      if (prev === nextIdx) return prev;
      setDirection(nextIdx > prev ? 1 : -1);
      return nextIdx;
    });
  };

  // Preload all 6 app screen previews for instant transitions
  useEffect(() => {
    STAGE_ITEMS.forEach((item) => {
      const img = new Image();
      img.src = item.src;
    });
  }, []);

  // Scroll-activated spotlight: whichever row is closest to the vertical center becomes active
  useEffect(() => {
    let rafId = 0;

    const updateActiveOnScroll = () => {
      rafId = 0;
      const viewportCenter = window.innerHeight * 0.48;
      let closestIdx = 0;
      let minDist = Infinity;

      rowRefs.current.forEach((el, idx) => {
        if (!el) return;
        const rect = el.getBoundingClientRect();
        const rowCenter = rect.top + rect.height / 2;
        const dist = Math.abs(rowCenter - viewportCenter);
        if (dist < minDist) {
          minDist = dist;
          closestIdx = idx;
        }
      });

      selectIndex(closestIdx);
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateActiveOnScroll);
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  const activeItem = STAGE_ITEMS[activeIdx];
  const ActiveIcon = activeItem.icon;

  return (
    <section className="ar-roster-section" id="discover" aria-label="Inside Aura app showcase">
      {/* Subtle full-bleed atmospheric backdrop crossfading with the active screen */}
      <div className="ar-roster-backdrop" aria-hidden="true">
        <AnimatePresence mode="sync">
          <motion.img
            key={activeItem.id}
            src={activeItem.src}
            alt=""
            className="ar-roster-bg-img"
            initial={{ opacity: 0, scale: 1.06 }}
            animate={{ opacity: 0.13, scale: 1.02 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          />
        </AnimatePresence>
        <div className="ar-roster-bg-vignette" />
      </div>

      <div className="ar-container ar-roster-inner">
        {/* Editorial Header */}
        <header className="ar-roster-header">
          <span className="ar-roster-kicker">Inside Aura</span>
          <h2 className="ar-roster-lead">
            Designed around <span className="ar-roster-accent">cosmic alignment</span>, deep
            prompts, and real conversation — every screen built to feel effortless.
          </h2>
        </header>

        {/* Main Split: Editorial List (Left) + Sticky App Screen Spotlight (Right) */}
        <div className="ar-roster-grid">
          <ul className="ar-roster-list" role="tablist" aria-label="Aura app features">
            {STAGE_ITEMS.map((item, idx) => {
              const isActive = idx === activeIdx;
              return (
                <li
                  key={item.id}
                  ref={(el) => {
                    rowRefs.current[idx] = el;
                  }}
                  className={`ar-roster-row ${isActive ? 'is-active' : ''}`}
                >
                  <button
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    className="ar-roster-btn"
                    onMouseEnter={() => selectIndex(idx)}
                    onFocus={() => selectIndex(idx)}
                    onClick={() => selectIndex(idx)}
                  >
                    <span className="ar-roster-num">{item.num}</span>
                    <span className="ar-roster-title">{item.label}</span>
                  </button>

                  {/* Mobile inline preview for small viewports */}
                  <div className={`ar-roster-mobile-preview ${isActive ? 'is-open' : ''}`}>
                    <div className="ar-roster-mobile-frame">
                      <img src={item.src} alt={item.alt} loading="lazy" />
                    </div>
                    <p className="ar-roster-mobile-detail">{item.detail}</p>
                  </div>
                </li>
              );
            })}
          </ul>

          {/* Desktop / Tablet Sticky Preview Frame */}
          <aside className="ar-roster-preview-col" aria-live="polite">
            <div className="ar-roster-preview-sticky">
              <div className="ar-roster-phone-frame">
                <AnimatePresence mode="popLayout" custom={direction}>
                  <motion.div
                    key={activeItem.id}
                    custom={direction}
                    className="ar-roster-phone-slide"
                    initial={{ opacity: 0, y: direction > 0 ? 44 : -44, scale: 0.96 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: direction > 0 ? -44 : 44, scale: 0.96 }}
                    transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <img
                      src={activeItem.src}
                      alt={activeItem.alt}
                      className="ar-roster-phone-img"
                      draggable="false"
                    />
                  </motion.div>
                </AnimatePresence>
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={activeItem.id}
                  className="ar-roster-caption"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                >
                  <div className="ar-roster-caption-meta">
                    <span className="ar-roster-caption-icon">
                      <ActiveIcon size={14} />
                    </span>
                    <span className="ar-roster-caption-step">
                      {activeItem.num} / 0{STAGE_ITEMS.length} · {activeItem.label}
                    </span>
                  </div>
                  <p className="ar-roster-caption-text">{activeItem.detail}</p>
                </motion.div>
              </AnimatePresence>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
