import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Sparkles } from 'lucide-react';

export default function AuraNavbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="aura-navbar">
      <div className="aura-navbar-inner">
        <motion.a
          href="/"
          className="aura-logo"
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
        >
          <div className="aura-logo-icon">
            <img src="/assets/icon.png" alt="Aura" />
          </div>
          <span className="aura-logo-text">Aura</span>
        </motion.a>

        {/* Desktop nav pills */}
        <nav className="aura-nav-pills">
          {['How it works', 'Synastry', 'Safety', 'Stories'].map((label, i) => (
            <motion.a
              key={label}
              href={`#${label.toLowerCase().replace(/\s+/g, '-')}`}
              className="aura-pill"
              initial={{ opacity: 0, y: -12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.08 * (i + 1), ease: 'easeOut' }}
            >
              {label}
            </motion.a>
          ))}
          <motion.a
            href="#download"
            className="aura-pill aura-pill-cta"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.48, ease: 'easeOut' }}
          >
            <Sparkles size={14} />
            Download Free
          </motion.a>
        </nav>

        {/* Mobile toggle */}
        <button
          type="button"
          className="aura-mobile-toggle"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          {open ? <X size={20} color="#450177" /> : <Menu size={20} color="#450177" />}
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            className="aura-mobile-drawer"
            initial={{ opacity: 0, y: -8, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.97 }}
            transition={{ duration: 0.2 }}
          >
            {['How it works', 'Synastry', 'Safety', 'Stories'].map((label) => (
              <a
                key={label}
                href={`#${label.toLowerCase().replace(/\s+/g, '-')}`}
                className="aura-pill"
                onClick={() => setOpen(false)}
              >
                {label}
              </a>
            ))}
            <a href="#download" className="aura-pill aura-pill-cta" onClick={() => setOpen(false)}>
              <Sparkles size={14} /> Download Free
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
