import React, { useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  MessageSquareHeart,
  RotateCcw,
  Compass,
  Orbit,
  Sparkles,
  Lock,
} from 'lucide-react';

const REEL_ITEMS = [
  {
    id: 'prompts',
    label: 'Discover Prompts',
    icon: MessageSquareHeart,
    detail: 'Every profile pairs photos with prompt answers and astrological match scores.',
    src: '/aura/app_screens/real_prompts_dual_cards.webp',
    alt: 'Aura profile prompt cards screen',
  },
  {
    id: 'rewind',
    label: 'Rewind & Filters',
    icon: RotateCcw,
    detail: 'Tap Rewind to revisit passes, or filter by age, distance, and horoscope compatibility.',
    src: '/aura/app_screens/real_rewind_filters.webp',
    alt: 'Aura rewind and horoscope filter controls',
  },
  {
    id: 'birthchart',
    label: 'Birth Chart',
    icon: Compass,
    detail: 'Explore your Vedic Sun, Moon sign, Western Sun, and Rising Sign & Life Houses.',
    src: '/aura/app_screens/real_birthchart_signs.webp',
    alt: 'Aura Vedic and Western birth chart screen',
  },
  {
    id: 'synastry',
    label: '36-Guna Synastry',
    icon: Orbit,
    detail: 'See Ashtakoot Milan scores, planetary aspects, and Mulank birth root compatibility.',
    src: '/aura/app_screens/real_synastry_veronica.webp',
    alt: 'Aura compatibility synastry report screen',
  },
  {
    id: 'misshearts',
    label: 'Miss Hearts AI',
    icon: Sparkles,
    detail: 'Your 24/7 AI dating helper for clever opening lines, fun date ideas, and match advice.',
    src: '/aura/app_screens/real_miss_hearts_ai.webp',
    alt: 'Miss Hearts 24/7 AI dating helper inside Aura',
  },
  {
    id: 'chat',
    label: 'Encrypted Chat',
    icon: Lock,
    detail: 'End-to-end encrypted conversations with your compatibility report one tap away.',
    src: '/aura/app_screens/real_chat_veronica.webp',
    alt: 'Aura end-to-end encrypted chat screen',
  },
];

export default function DiscoverShowcaseSection() {
  const viewportRef = useRef(null);
  const pillRef = useRef(null);
  const [hovered, setHovered] = useState(false);
  const [selectedId, setSelectedId] = useState('prompts');
  const [pausedBySelect, setPausedBySelect] = useState(false);

  const handleMouseMove = (e) => {
    if (!viewportRef.current || !pillRef.current) return;
    const rect = viewportRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    pillRef.current.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%)`;
  };

  const activeItem = REEL_ITEMS.find((item) => item.id === selectedId) || REEL_ITEMS[0];
  const ActiveIcon = activeItem.icon;
  const loop = [...REEL_ITEMS, ...REEL_ITEMS];

  return (
    <section className="ar-reel-section" id="discover">
      <div className="ar-container">
        <div className="ar-reel-head">
          <div>
            <h2 className="ar-h2">Inside Aura.</h2>
          </div>
          <p className="ar-sub">Birth charts, astrological match scores, prompts, and Miss Hearts.</p>
        </div>
      </div>

      <div
        className={`ar-reel-viewport ${pausedBySelect ? 'is-paused' : ''}`}
        ref={viewportRef}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => {
          setHovered(false);
          setPausedBySelect(false);
        }}
        onMouseMove={handleMouseMove}
      >
        <div className="ar-reel-track">
          {loop.map((item, i) => {
            const Icon = item.icon;
            const isSelected = item.id === selectedId;
            return (
              <figure
                className={`ar-reel-card ${isSelected ? 'is-selected' : ''}`}
                key={`${item.label}-${i}`}
                aria-hidden={i >= REEL_ITEMS.length}
                onMouseEnter={() => setSelectedId(item.id)}
                onClick={() => {
                  setSelectedId(item.id);
                  setPausedBySelect((p) => !p);
                }}
              >
                <div className="ar-reel-frame">
                  <img
                    src={item.src}
                    alt={i < REEL_ITEMS.length ? item.alt : ''}
                    loading="lazy"
                    draggable="false"
                  />
                </div>
                <figcaption className="ar-reel-caption">
                  <span className="ar-reel-icon" aria-hidden="true">
                    <Icon size={14} />
                  </span>
                  <span className="ar-reel-label">{item.label}</span>
                </figcaption>
              </figure>
            );
          })}
        </div>

        <div
          ref={pillRef}
          className={`ar-cursor-pill ${hovered ? 'is-visible' : ''}`}
          aria-hidden="true"
        >
          {pausedBySelect ? 'Resume glide' : 'Inspect feature'}
        </div>
      </div>

      {/* Progressive feature detail bar + interactive selector pills */}
      <div className="ar-container">
        <div className="ar-reel-inspector">
          <div className="ar-reel-pills" role="tablist" aria-label="Inside Aura features">
            {REEL_ITEMS.map((item) => {
              const Icon = item.icon;
              const isActive = item.id === selectedId;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  className={`ar-reel-tab ${isActive ? 'is-active' : ''}`}
                  onClick={() => setSelectedId(item.id)}
                >
                  <Icon size={13} />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={activeItem.id}
              className="ar-reel-detail-bar"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            >
              <span className="ar-reel-detail-badge">
                <ActiveIcon size={15} />
              </span>
              <p className="ar-reel-detail-text">
                <strong>{activeItem.label}:</strong> {activeItem.detail}
              </p>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
