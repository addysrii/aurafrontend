import React from 'react';
import { motion } from 'framer-motion';

const STATS = [
  { num: '2M+', label: 'Verified profiles' },
  { num: '87%', label: 'Match satisfaction' },
  { num: '340K+', label: 'Couples formed' },
  { num: '12', label: 'Planets analysed' },
];

export default function AuraTrust() {
  return (
    <>
      {/* Stats Bar */}
      <div className="aura-stats-bar">
        <div className="aura-stats-inner">
          {STATS.map((s, i) => (
            <motion.div
              key={s.label}
              className="aura-stat-item"
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
            >
              <span className="aura-stat-num font-bricolage">{s.num}</span>
              <p className="aura-stat-label font-lato">{s.label}</p>
            </motion.div>
          ))}
        </div>
      </div>

      {/* GROW CONNECTION — Full-bleed photo section (like Slice "Grow Your Money") */}
      <section id="safety" style={{ position: 'relative', overflow: 'hidden', minHeight: 560 }}>
        {/* Background photo */}
        <motion.div
          style={{ position: 'absolute', inset: 0, width: '100%', height: '115%', top: '-7.5%' }}
          initial={{ y: 0 }}
          whileInView={{ y: 0 }}
          viewport={{ once: true }}
        >
          <motion.img
            src="/assets/aura_grow_bg.jpg"
            alt=""
            style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center' }}
          />
        </motion.div>
        {/* Dark tint */}
        <div style={{
          position: 'absolute', inset: 0,
          background: 'linear-gradient(90deg, rgba(13,1,20,0.82) 0%, rgba(13,1,20,0.42) 55%, rgba(13,1,20,0.15) 100%)'
        }} />

        {/* Content */}
        <div style={{
          position: 'relative', zIndex: 2,
          maxWidth: 1360, margin: '0 auto',
          padding: '100px 64px',
          display: 'flex', flexDirection: 'column', alignItems: 'flex-start',
          justifyContent: 'center', minHeight: 560,
        }}>
          <motion.span
            className="aura-section-eyebrow"
            style={{ color: '#C084FC' }}
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            Your safety comes first
          </motion.span>

          <motion.h2
            className="font-bricolage"
            style={{
              fontSize: 'clamp(2.6rem, 4.5vw, 4.8rem)',
              fontWeight: 800,
              lineHeight: '92%',
              letterSpacing: '-2px',
              color: '#FFFFFF',
              marginBottom: 20,
              maxWidth: 680,
            }}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.65, delay: 0.12 }}
          >
            Date in a<br />safe space
          </motion.h2>

          <motion.p
            className="font-lato"
            style={{
              fontSize: '1.2rem', lineHeight: '150%',
              color: 'rgba(255,255,255,0.75)',
              maxWidth: 480, marginBottom: 44,
            }}
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.22 }}
          >
            From the first swipe to the first date. Biometric-verified, end-to-end encrypted, zero dark patterns.
          </motion.p>

          {/* Trust chips */}
          <motion.div
            style={{ display: 'flex', gap: 14, flexWrap: 'wrap' }}
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55, delay: 0.32 }}
          >
            {[
              { icon: '🛡️', text: 'Biometric verified' },
              { icon: '🔒', text: 'End-to-end encrypted' },
              { icon: '🌿', text: 'No dark patterns' },
            ].map(c => (
              <div
                key={c.text}
                className="aura-chip font-rubik"
                style={{ fontSize: 14, padding: '10px 20px' }}
              >
                {c.icon}&nbsp;&nbsp;{c.text}
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* SAFE SPACE — Photo with right-side text (like Slice "Safe Space") */}
      <section style={{ position: 'relative', overflow: 'hidden', minHeight: 520 }}>
        {/* Background photo */}
        <div style={{ position: 'absolute', inset: 0 }}>
          <img
            src="/assets/aura_safe_bg.jpg"
            alt=""
            style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center' }}
          />
          <div style={{
            position: 'absolute', inset: 0,
            background: 'linear-gradient(90deg, rgba(255,248,240,0.1) 0%, rgba(255,248,240,0.0) 40%, rgba(255,248,240,0.92) 65%, #fff8f0 100%)'
          }} />
        </div>

        {/* Right-side content */}
        <div style={{
          position: 'relative', zIndex: 2,
          maxWidth: 1360, margin: '0 auto',
          padding: '100px 64px',
          display: 'flex', justifyContent: 'flex-end',
          minHeight: 520, alignItems: 'center',
        }}>
          <motion.div
            style={{ maxWidth: 460 }}
            initial={{ opacity: 0, x: 36 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] }}
          >
            <span className="aura-section-eyebrow">Smart matching</span>
            <h2
              className="font-bricolage"
              style={{
                fontSize: 'clamp(2.2rem, 3.6vw, 3.8rem)',
                fontWeight: 800,
                lineHeight: '92%',
                letterSpacing: '-1.5px',
                color: '#0D0114',
                marginBottom: 16,
              }}
            >
              Find your<br />cosmic twin
            </h2>
            <p
              className="font-lato"
              style={{ fontSize: '1.1rem', lineHeight: '150%', color: 'rgba(13,1,20,0.65)', marginBottom: 32 }}
            >
              Aura's AI combines planetary positions, personality prompts, and lifestyle preferences to surface people you'll actually want to meet.
            </p>
            <a href="#download" className="aura-btn-primary font-bricolage" style={{ fontSize: '1rem', padding: '14px 30px' }}>
              ✦ Start matching
            </a>
          </motion.div>
        </div>
      </section>
    </>
  );
}
