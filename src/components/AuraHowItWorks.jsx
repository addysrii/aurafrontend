import React from 'react';
import { motion } from 'framer-motion';

const staggerContainer = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12 } },
};

const cardVariant = {
  hidden: { opacity: 0, y: 40 },
  show: { opacity: 1, y: 0, transition: { duration: 0.55, ease: [0.25, 0.46, 0.45, 0.94] } },
};

const BENTO_CARDS = [
  {
    span: 'span-7',
    eyebrow: 'Step 1',
    title: 'Chart your birth',
    desc: 'Enter your date, time, and place of birth. Aura builds your full natal chart — Sun, Moon, Rising, and 9 other placements.',
    dark: false,
    img: '/assets/onboarding_story/onboarding_story_cosmic_art.png',
    num: '01',
  },
  {
    span: 'span-5',
    eyebrow: 'Step 2',
    title: 'Verify your identity',
    desc: 'One-time biometric liveness check. Your profile is permanently verified — no bots, no fakes.',
    dark: true,
    gif: '/assets/onboarding_verify_female_light.gif',
    num: '02',
  },
  {
    span: 'span-5',
    eyebrow: 'Step 3',
    title: 'Write your prompts',
    desc: 'Express your personality through curated cosmic prompts. Your words attract the right energy.',
    dark: false,
    gif: '/assets/onboarding_prompts_female_light.gif',
    num: '03',
  },
  {
    span: 'span-7',
    eyebrow: 'Step 4',
    title: 'Discover aligned souls',
    desc: 'See matches ranked by synastry score. Every connection is filtered for real astrological chemistry — not just looks.',
    dark: false,
    purple: true,
    img: '/assets/onboarding_story/onboarding_story_world_art.png',
    num: '04',
  },
];

export default function AuraHowItWorks() {
  return (
    <section className="aura-how-section">
      <div className="aura-how-header">
        <motion.span
          className="aura-section-eyebrow"
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          How it works
        </motion.span>
        <motion.h2
          className="aura-section-title font-bricolage"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          Four steps to<br />your cosmic match
        </motion.h2>
        <motion.p
          className="aura-section-sub font-lato"
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55, delay: 0.2 }}
        >
          From chart to chemistry in minutes.
        </motion.p>
      </div>

      <motion.div
        className="aura-bento-grid"
        variants={staggerContainer}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: '-60px' }}
      >
        {BENTO_CARDS.map((card) => (
          <motion.div
            key={card.num}
            className={`aura-bento-card ${card.span} ${card.dark ? 'dark' : ''} ${card.purple ? 'purple' : ''}`}
            variants={cardVariant}
            whileHover={{ y: -6, transition: { duration: 0.25 } }}
          >
            <div>
              <div className="aura-number-badge font-rubik">{card.num}</div>
              <p className="aura-bento-eyebrow font-rubik">{card.eyebrow}</p>
              <h3 className="aura-bento-title font-bricolage">{card.title}</h3>
              <p className="aura-bento-desc font-lato">{card.desc}</p>
            </div>
            <div className="aura-bento-visual">
              {card.gif && (
                <img
                  src={card.gif}
                  alt={card.title}
                  className="aura-bento-gif"
                />
              )}
              {card.img && (
                <img
                  src={card.img}
                  alt={card.title}
                  className="aura-bento-img"
                />
              )}
            </div>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}
