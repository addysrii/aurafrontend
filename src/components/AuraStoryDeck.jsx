import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const STORIES = [
  {
    id: 'sparks',
    label: 'First sparks',
    title: 'Instant chemistry, not algorithms',
    desc: 'Get new matches every week based on live planetary transits. No codes, no endless swiping — just real chemistry.',
    bg: '/assets/aura_deck_sparks.jpg',
  },
  {
    id: 'verify',
    label: 'Real people',
    title: 'No bots. No catfish. Ever.',
    desc: 'Every person you see is biometric-verified and present. Meet real people who show up as themselves.',
    bg: '/assets/aura_deck_verify.jpg',
  },
  {
    id: 'together',
    label: 'First date',
    title: 'From match to moment',
    desc: 'Verified matches lead to real dates. Join thousands of couples who found each other through the cosmos.',
    bg: '/assets/aura_deck_rewards.jpg',
  },
];

export default function AuraStoryDeck() {
  const [activeIdx, setActiveIdx] = useState(0);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const total = 5000, step = 50;
    const inc = (step / total) * 100;
    const t = setInterval(() => {
      setProgress(p => {
        if (p >= 100) { setActiveIdx(c => (c + 1) % STORIES.length); return 0; }
        return p + inc;
      });
    }, step);
    return () => clearInterval(t);
  }, [activeIdx]);

  const select = (i) => { setActiveIdx(i); setProgress(0); };
  const story = STORIES[activeIdx];

  return (
    <section id="how-it-works" className="aura-story-section">
      {/* Header text */}
      <div className="aura-story-header">
        <motion.span
          className="aura-section-eyebrow"
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          Why Aura
        </motion.span>
        <motion.h2
          className="aura-section-title font-bricolage"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          Date with intention,<br />not algorithms
        </motion.h2>
        <motion.p
          className="aura-section-sub font-lato"
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55, delay: 0.2 }}
        >
          Ancient astrology meets modern verification to give you matches that feel inevitable.
        </motion.p>
      </div>

      {/* 3-Layer Stacking Deck — exact Slice architecture */}
      <motion.div
        className="aura-deck-container"
        initial={{ opacity: 0, y: 70 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-60px' }}
        transition={{ duration: 0.85, ease: [0.25, 0.46, 0.45, 0.94] }}
      >
        {/* Back card (86%) */}
        <div className="aura-deck-layer layer-back">
          <img src={STORIES[(activeIdx + 2) % STORIES.length].bg} alt="" className="aura-deck-img" />
        </div>

        {/* Mid card (91%) */}
        <div className="aura-deck-layer layer-mid">
          <img src={STORIES[(activeIdx + 1) % STORIES.length].bg} alt="" className="aura-deck-img" />
        </div>

        {/* Front active card (96%) */}
        <div className="aura-deck-layer layer-front">
          <AnimatePresence mode="wait">
            <motion.img
              key={story.id}
              src={story.bg}
              alt={story.title}
              className="aura-deck-img"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.55 }}
            />
          </AnimatePresence>
          <div className="aura-deck-vignette" />

          {/* Frosted glass story card */}
          <AnimatePresence mode="wait">
            <motion.div
              key={story.id + '-card'}
              className="aura-deck-glass-card"
              initial={{ opacity: 0, x: -24, filter: 'blur(10px)' }}
              animate={{ opacity: 1, x: 0, filter: 'blur(0px)' }}
              exit={{ opacity: 0, x: 24, filter: 'blur(6px)' }}
              transition={{ duration: 0.5 }}
            >
              <h3 className="aura-deck-glass-title font-bricolage">{story.title}</h3>
              <p className="aura-deck-glass-desc font-lato">{story.desc}</p>
            </motion.div>
          </AnimatePresence>

          {/* Bottom auto-advancing tabs */}
          <div className="aura-deck-tabs">
            {STORIES.map((s, i) => (
              <button key={s.id} type="button" className="aura-tab-btn" onClick={() => select(i)}>
                <span className={`aura-tab-label font-bricolage ${i === activeIdx ? 'active' : ''}`}>
                  {s.label}
                </span>
                <div className="aura-tab-track">
                  <div
                    className="aura-tab-fill"
                    style={{ width: i === activeIdx ? `${progress}%` : i < activeIdx ? '100%' : '0%' }}
                  />
                </div>
              </button>
            ))}
          </div>
        </div>
      </motion.div>
    </section>
  );
}
