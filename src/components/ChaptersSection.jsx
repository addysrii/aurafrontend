import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, ShieldCheck, HeartHandshake, Compass, CheckCircle2 } from 'lucide-react';

const CHAPTERS = [
  {
    num: "01",
    tag: "ASTRONOMICAL MATHEMATICS",
    title: "Not newspaper horoscopes. Real celestial mechanics.",
    subtitle: "We calculate exact planetary coordinates down to the minute and geographical latitude of your birth.",
    description: "Traditional dating algorithms match you on a 2-mile radius and a 1-sentence bio. Aura computes real synastry aspects — trines, sextiles, squares, and conjunctions across your Sun (core values), Moon (emotional safety), and Venus (love language).",
    image: "/assets/synastry_hands_zodiac.png",
    stat: "98.4%",
    statLabel: "Synastry Accuracy Rate"
  },
  {
    num: "02",
    tag: "MAGNETIC CONVERSATION",
    title: "Never start a conversation with a dry 'hey' again.",
    subtitle: "Daily celestial icebreakers tailored to your mutual astrological tension.",
    description: "Every match unlocks personalized conversational sparks derived from your planetary synergies. Discover why you ignite, what sparks your curiosity, and the intellectual debates written in your charts.",
    image: "/assets/playstore_feature_graphic.png",
    stat: "4.8x",
    statLabel: "Higher Response Rate"
  },
  {
    num: "03",
    tag: "ZERO TOLERANCE BOTS",
    title: "100% verified humans. Zero catfishes. Zero creeps.",
    subtitle: "Real-time 3D biometric liveness detection and strict 18+ adult standards.",
    description: "Every member completes a biometric scan before entering the Aura Orbit. If they don't match their photos, they don't get in. Combined with discreet anonymous in-app reporting, you can date with complete peace of mind.",
    image: "/assets/cosmic_synastry_emblem.jpg",
    stat: "100%",
    statLabel: "Human Verified Profiles"
  }
];

export default function ChaptersSection() {
  return (
    <section id="synastry" className="luxury-chapters-section">
      <div className="chapters-container">
        {CHAPTERS.map((chap, idx) => (
          <div key={chap.num} className="chapter-fullscreen-row">
            {/* Visual Column */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className={`chapter-visual-pane ${idx % 2 === 1 ? 'order-flip' : ''}`}
            >
              <div className="chapter-media-card">
                <img src={chap.image} alt={chap.title} className="chapter-img" />
                <div className="chapter-overlay-gradient"></div>

                <div className="chapter-floating-stat luxury-capsule">
                  <span className="stat-big font-syne gold-gradient-text">{chap.stat}</span>
                  <span className="stat-sub font-syne">{chap.statLabel}</span>
                </div>
              </div>
            </motion.div>

            {/* Text Column */}
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
              className="chapter-text-pane"
            >
              <div className="chapter-badge-row">
                <span className="chapter-number font-syne">{chap.num}</span>
                <span className="chapter-tag-pill font-syne">{chap.tag}</span>
              </div>

              <h2 className="chapter-headline font-syne">
                {chap.title}
              </h2>

              <p className="chapter-subtitle font-syne">
                {chap.subtitle}
              </p>

              <p className="chapter-body">
                {chap.description}
              </p>
            </motion.div>
          </div>
        ))}
      </div>
    </section>
  );
}
