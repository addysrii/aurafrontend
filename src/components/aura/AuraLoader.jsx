import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

export default function AuraLoader() {
  const [visible, setVisible] = useState(() => {
    if (typeof window === 'undefined') return false;
    return !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });
  const [winking, setWinking] = useState(false);

  useEffect(() => {
    if (!visible) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const winkOn = window.setTimeout(() => setWinking(true), 480);
    const winkOff = window.setTimeout(() => setWinking(false), 820);
    const dismiss = window.setTimeout(() => setVisible(false), 1180);

    return () => {
      window.clearTimeout(winkOn);
      window.clearTimeout(winkOff);
      window.clearTimeout(dismiss);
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
          transition={{ duration: 0.44, ease: [0.76, 0, 0.24, 1] }}
          aria-hidden="true"
        >
          <div className="ar-loader-pattern" />

          <motion.div
            className="ar-loader-core"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, y: -24, scale: 0.95 }}
            transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
          >
            <motion.div
              className="ar-loader-bubble"
              initial={{ opacity: 0, y: 10, scale: 0.92 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ delay: 0.14, duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
            >
              <span className="ar-loader-bubble-tag">Miss Hearts</span>
              <p className="ar-loader-greeting">Hello! Welcome to Aura Dating</p>
            </motion.div>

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

              <motion.img
                src={winking ? '/assets/super_like_icon_wink.png' : '/assets/super_like_icon_normal.png'}
                alt="Miss Hearts"
                className="ar-loader-mascot"
                initial={{ scale: 0.78, rotate: -6 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
