import React, { useState, useRef } from 'react';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';

export default function GrowChemistrySection() {
  const [sliderVal, setSliderVal] = useState(25);
  const containerRef = useRef(null);

  // Parallax scroll tracking
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const smoothProgress = useSpring(scrollYProgress, { stiffness: 80, damping: 20 });
  const cardScale = useTransform(smoothProgress, [0, 0.4, 0.8], [0.94, 1, 0.98]);
  const cardY = useTransform(smoothProgress, [0, 0.4], [50, 0]);

  // Dynamic calculations
  const synergyScore = (85 + (sliderVal / 50) * 13).toFixed(1);
  const matchMultiplier = (2.0 + (sliderVal / 50) * 3.2).toFixed(1);

  return (
    <section ref={containerRef} id="chemistry" className="slice-grow-section">
      <div className="slice-grow-container">
        {/* Animated Background gradient shell */}
        <motion.div 
          style={{ scale: cardScale, y: cardY }}
          className="slice-grow-card-shell"
        >
          <div className="slice-grow-inner">
            {/* Headline */}
            <h2 className="slice-grow-heading font-bricolage">
              Grow your chemistry,<br />
              transparently
            </h2>

            {/* 3 Columns Grid */}
            <div className="slice-grow-grid">
              {/* Card 1: Zero superficial algorithms */}
              <motion.div 
                whileHover={{ y: -6, transition: { duration: 0.2 } }}
                className="slice-feature-pill-card"
              >
                <h3 className="feature-pill-title font-bricolage">
                  Zero superficial<br />algorithms
                </h3>
                <p className="feature-pill-desc">
                  Curated astrological compatibility with no hidden paywalls on mutual matches.
                </p>
              </motion.div>

              {/* Card 2: Chemistry Refreshed Everyday */}
              <motion.div 
                whileHover={{ y: -6, transition: { duration: 0.2 } }}
                className="slice-feature-pill-card"
              >
                <h3 className="feature-pill-title font-bricolage">
                  Chemistry refreshed<br />every day
                </h3>
                <div className="feature-card-media-box">
                  <img 
                    src="/assets/onboarding_cosmic_synastry_dark.gif" 
                    alt="Cosmic Synastry" 
                    className="feature-media-img"
                  />
                </div>
                <p className="feature-pill-desc">
                  Watch your compatibility insights deepen every single day as planetary transits shift.
                </p>
              </motion.div>

              {/* Card 3: Interactive Slider Card */}
              <motion.div 
                whileHover={{ y: -6, transition: { duration: 0.2 } }}
                className="slice-feature-pill-card slice-calculator-widget-card"
              >
                <h3 className="feature-pill-title font-bricolage">
                  Linked to 100%<br />natal chart synastry
                </h3>

                {/* White Inner Card */}
                <div className="calc-white-box">
                  <div className="calc-header-amount">
                    <h4 className="calc-big-stat font-rubik">{synergyScore}%</h4>
                    <p className="calc-sub-stat font-rubik">{matchMultiplier}x higher genuine connection rate</p>
                  </div>

                  {/* Comparison Rows */}
                  <div className="calc-comparison-list">
                    <div className="calc-compare-row">
                      <div className="compare-label-group">
                        <span className="compare-main-lbl">Match with Aura</span>
                        <span className="compare-sub-lbl">@ Precision Ephemeris</span>
                      </div>
                      <span className="compare-val-green font-rubik">True Connection</span>
                    </div>

                    <div className="calc-compare-row">
                      <div className="compare-label-group">
                        <span className="compare-main-lbl">Traditional swipe apps</span>
                        <span className="compare-sub-lbl">@ ~2% response rate</span>
                      </div>
                      <span className="compare-val-muted font-rubik">Ghosted / Dead End</span>
                    </div>
                  </div>

                  {/* Slider */}
                  <div className="slice-slider-wrapper">
                    <div className="slider-tooltip" style={{ left: `${(sliderVal / 50) * 100}%` }}>
                      <span>Level {Math.round(sliderVal / 5)}</span>
                    </div>
                    <input 
                      type="range" 
                      min="1" 
                      max="50" 
                      value={sliderVal} 
                      onChange={(e) => setSliderVal(Number(e.target.value))}
                      className="slice-range-input"
                      aria-label="Adjust compatibility depth"
                    />
                  </div>
                </div>

                <p className="feature-pill-desc">
                  Your chemistry score moves with real ephemeris coordinates. Completely transparent, no hidden black-box tricks.
                </p>
              </motion.div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
