import React, { useState, useRef } from 'react';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';
import { Flame, Wind, Mountain, Droplets, Heart, Shield, Sparkles } from 'lucide-react';

const ORBIT_CATEGORIES = [
  { id: 'fire', label: 'Fire & Passion', angle: 0, icon: <Flame size={16} color="#FF9400" />, title: 'Spontaneous Chemistry', desc: 'Raw passion, magnetic attraction, and playful energy that never gets boring.' },
  { id: 'air', label: 'Air & Intellect', angle: 60, icon: <Wind size={16} color="#4E90E1" />, title: 'Effortless Conversation', desc: 'Late night 3 AM banter, philosophical debates, and mutual intellectual freedom.' },
  { id: 'earth', label: 'Earth & Grounding', angle: 120, icon: <Mountain size={16} color="#00A92A" />, title: 'Unshakeable Stability', desc: 'Deep loyalty, reliability, and shared visions for building an authentic life together.' },
  { id: 'water', label: 'Water & Empathy', angle: 180, icon: <Droplets size={16} color="#00C4DF" />, title: 'Psychic Soul Resonance', desc: 'Intuitive emotional safety, feeling seen without having to explain yourself.' },
  { id: 'venus', label: 'Venus Alignment', angle: 240, icon: <Heart size={16} color="#F4789F" />, title: 'Love Languages Synced', desc: 'Affection, romance aesthetics, and mutual expressions of authentic adoration.' },
  { id: 'saturn', label: 'Saturn Longevity', angle: 300, icon: <Shield size={16} color="#8972DE" />, title: 'Long-term Compatibility', desc: 'Enduring partnership built on trust, respect, and mutual evolution.' },
];

export default function OrbitWheelSection() {
  const sectionRef = useRef(null);
  const [activeCategory, setActiveCategory] = useState(ORBIT_CATEGORIES[0]);
  const [rotationOffset, setRotationOffset] = useState(0);

  // Scroll driven rotation
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"]
  });

  const smoothScroll = useSpring(scrollYProgress, { stiffness: 60, damping: 20 });
  const scrollRotation = useTransform(smoothScroll, [0, 1], [-30, 90]);

  const handleSelect = (cat) => {
    setActiveCategory(cat);
    setRotationOffset(-cat.angle);
  };

  return (
    <section ref={sectionRef} id="orbit" className="slice-orbit-section">
      <div className="slice-orbit-container">
        {/* Header */}
        <div className="slice-orbit-header">
          <h2 className="slice-orbit-title font-bricolage">
            Know where your<br />connection flows
          </h2>
          <p className="slice-orbit-sub">
            See exactly how celestial energies align, spot chemistry patterns, and make intentional decisions.
          </p>
        </div>

        {/* Orbit Wheel Arena */}
        <div className="slice-orbit-arena">
          {/* Circular Orbit Track */}
          <div className="orbit-track-circular">
            <motion.div 
              className="orbit-rotating-ring"
              style={{ rotate: scrollRotation }}
              animate={{ rotate: rotationOffset }}
              transition={{ type: "spring", stiffness: 70, damping: 18 }}
            >
              {ORBIT_CATEGORIES.map((cat, idx) => {
                const rad = (cat.angle * Math.PI) / 180;
                // Radius of orbital circle: 220px
                const r = 220;
                const x = Math.cos(rad) * r;
                const y = Math.sin(rad) * r;

                return (
                  <button
                    key={cat.id}
                    type="button"
                    className={`orbit-satellite-pill ${activeCategory.id === cat.id ? 'active-satellite' : ''}`}
                    style={{
                      transform: `translate(${x}px, ${y}px)`
                    }}
                    onClick={() => handleSelect(cat)}
                  >
                    <div className="satellite-icon">{cat.icon}</div>
                    <span className="satellite-label font-rubik">{cat.label}</span>
                  </button>
                );
              })}
            </motion.div>
          </div>

          {/* Central Showcase Card */}
          <motion.div 
            key={activeCategory.id}
            initial={{ opacity: 0, scale: 0.94, y: 15 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="orbit-center-showcase-card"
          >
            <div className="showcase-card-media">
              <img 
                src="/assets/splash_cosmic_illustration.png" 
                alt={activeCategory.title} 
                className="showcase-card-img" 
              />
              <div className="showcase-gradient-mask"></div>
              
              <div className="showcase-category-tag font-rubik">
                {activeCategory.icon}
                <span>{activeCategory.label}</span>
              </div>
            </div>

            <div className="showcase-card-body">
              <h3 className="showcase-title font-bricolage">{activeCategory.title}</h3>
              <p className="showcase-desc">{activeCategory.desc}</p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
