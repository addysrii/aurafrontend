import React from 'react';
import { motion } from 'framer-motion';
import { Star, Moon, Sun } from 'lucide-react';

const CHIPS = [
  { label: 'Sun Sign ☀️', color: '#FF9400' },
  { label: 'Moon Sign 🌙', color: '#C084FC' },
  { label: 'Rising ⬆️', color: '#60A5FA' },
  { label: 'Venus 💖', color: '#F472B6' },
  { label: 'Mars 🔥', color: '#FB7185' },
  { label: 'Saturn 🪐', color: '#A78BFA' },
];

export default function AuraSynastry() {
  return (
    <section id="synastry" className="aura-synastry-section">
      <div className="aura-synastry-shell">
        {/* Background image */}
        <div style={{ position: 'absolute', inset: 0, overflow: 'hidden' }}>
          <img
            src="/assets/aura_synastry_bg.jpg"
            alt=""
            style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center', opacity: 0.55 }}
          />
          <div style={{
            position: 'absolute', inset: 0,
            background: 'linear-gradient(135deg, rgba(13,1,20,0.88) 0%, rgba(45,0,80,0.72) 50%, rgba(13,1,20,0.85) 100%)'
          }} />
        </div>

        {/* Left: content */}
        <motion.div
          className="aura-synastry-content"
          initial={{ opacity: 0, x: -44 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.75, ease: [0.25, 0.46, 0.45, 0.94] }}
        >
          <span className="aura-section-eyebrow" style={{ color: '#C084FC' }}>Synastry Engine</span>

          <h2 className="aura-synastry-title font-bricolage">
            Grow your<br />connection,<br />cosmically
          </h2>

          <p className="aura-synastry-desc font-lato">
            Aura computes 12+ planetary placements per person and cross-references them with your match.
            No guesswork — pure celestial mathematics that has predicted compatibility for 3,000 years.
          </p>

          <div className="aura-synastry-chips">
            {CHIPS.map((c, i) => (
              <motion.span
                key={c.label}
                className="aura-chip font-rubik"
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.35, delay: i * 0.07 }}
                whileHover={{ scale: 1.06 }}
              >
                <span className="aura-chip-dot" style={{ background: c.color }} />
                {c.label}
              </motion.span>
            ))}
          </div>

          <motion.a
            href="#download"
            className="aura-btn-primary font-bricolage"
            style={{ display: 'inline-flex', fontSize: '1rem', padding: '14px 30px' }}
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.97 }}
          >
            ✦ &nbsp;Try it free
          </motion.a>
        </motion.div>

        {/* Right: visual — the zodiac image floats */}
        <motion.div
          className="aura-synastry-visual"
          initial={{ opacity: 0, x: 44 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.75, delay: 0.18, ease: [0.25, 0.46, 0.45, 0.94] }}
        >
          <motion.img
            src="/assets/aura_synastry_bg.jpg"
            alt="Cosmic synastry chart"
            className="aura-synastry-img"
            animate={{ y: [0, -12, 0] }}
            transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
            style={{ borderRadius: '2.2rem', border: '1px solid rgba(192,132,252,0.25)' }}
          />
        </motion.div>
      </div>
    </section>
  );
}
