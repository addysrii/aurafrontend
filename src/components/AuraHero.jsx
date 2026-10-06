import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

export default function AuraHero() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const imgY = useTransform(scrollYProgress, [0, 1], ['0%', '22%']);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.55], [1, 0]);
  const contentY = useTransform(scrollYProgress, [0, 0.55], ['0%', '-8%']);

  return (
    <section ref={ref} className="aura-hero" id="home">
      {/* Parallax background photo */}
      <motion.div
        style={{ y: imgY, position: 'absolute', inset: 0, width: '100%', height: '110%', top: '-5%' }}
      >
        <img
          src="/assets/aura_hero_bg.jpg"
          alt=""
          style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center top' }}
        />
      </motion.div>

      {/* Gradient overlay */}
      <div className="aura-hero-gradient" />

      {/* Hero content */}
      <motion.div className="aura-hero-content" style={{ opacity: contentOpacity, y: contentY }}>
        <motion.div
          className="aura-hero-eyebrow"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <span className="aura-hero-eyebrow-dot" />
          India's First Cosmic Dating App
        </motion.div>

        <motion.h1
          className="aura-hero-title font-bricolage"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.35, ease: [0.25, 0.46, 0.45, 0.94] }}
        >
          Love written<br />
          <span className="grad">in the stars</span>
        </motion.h1>

        <motion.p
          className="aura-hero-sub font-lato"
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.5 }}
        >
          Real astrological synastry. 100% biometric-verified profiles.
          Meet people whose stars actually align with yours.
        </motion.p>

        <motion.div
          className="aura-hero-cta-row"
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.65 }}
        >
          <a href="#download" className="aura-btn-primary font-bricolage">
            ✦ &nbsp;Get the App — Free
          </a>
          <a href="#how-it-works" className="aura-btn-secondary font-bricolage">
            See how it works
          </a>
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        className="aura-scroll-indicator"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4 }}
        style={{ opacity: contentOpacity }}
      >
        <span className="aura-scroll-text">Scroll</span>
        <div className="aura-scroll-line" />
      </motion.div>
    </section>
  );
}
