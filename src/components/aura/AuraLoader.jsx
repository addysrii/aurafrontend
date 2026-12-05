import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

export default function AuraLoader({ theme = 'light' }) {
  const [visible, setVisible] = useState(() => {
    if (typeof window === 'undefined') return false;
    return !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (!visible) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const durationMs = 1950;
    const start = performance.now();
    let rafId = 0;

    const tick = (now) => {
      const elapsed = now - start;
      const t = Math.min(1, elapsed / durationMs);
      // Ease-out cubic progression
      const eased = 1 - Math.pow(1 - t, 3);
      setProgress(Math.round(eased * 100));
      if (t < 1) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    rafId = window.requestAnimationFrame(tick);

    const timer = window.setTimeout(() => {
      setVisible(false);
    }, 2150);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.clearTimeout(timer);
      document.body.style.overflow = prevOverflow;
    };
  }, [visible]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="ar-loader"
          initial={{ y: 0 }}
          exit={{ y: '-100%' }}
          transition={{ duration: 0.75, ease: [0.76, 0, 0.24, 1] }}
          aria-hidden="true"
        >
          <div className="ar-loader-pattern" />

          <motion.div
            className="ar-loader-core"
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, y: -24, scale: 0.96 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="ar-loader-emblem">
              <svg className="ar-loader-orbit" viewBox="0 0 220 220" fill="none" aria-hidden="true">
                <circle
                  cx="110"
                  cy="110"
                  r="102"
                  stroke="rgba(142, 112, 63, 0.28)"
                  strokeWidth="1"
                />
                <circle
                  cx="110"
                  cy="110"
                  r="86"
                  stroke="rgba(142, 112, 63, 0.45)"
                  strokeWidth="1"
                  strokeDasharray="4 7"
                />
                <circle cx="110" cy="8" r="3.5" fill="#8E703F" />
                <circle cx="110" cy="212" r="2.5" fill="#CBB082" />
              </svg>

              <img
                src={theme === 'dark' ? '/aura/aura-dating-logo-white.webp' : '/aura/aura-dating-logo-dark.webp'}
                alt="Aura Dating"
                className="ar-loader-logo"
              />
            </div>

            <div className="ar-loader-meter">
              <span className="ar-loader-percent">{progress}%</span>
              <div className="ar-loader-bar-track">
                <div
                  className="ar-loader-bar-fill"
                  style={{ transform: `scaleX(${progress / 100})` }}
                />
              </div>
              <p className="ar-loader-caption">Aligning your cosmos</p>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
