import React from 'react';
import { motion } from 'framer-motion';

export default function AuraDownload() {
  return (
    <section id="download" className="aura-download-section">
      <div className="aura-download-shell">
        <div className="aura-download-bg" />

        {/* Left: Content */}
        <motion.div
          className="aura-download-content"
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.75, ease: [0.25, 0.46, 0.45, 0.94] }}
        >
          <span className="aura-section-eyebrow" style={{ color: '#C084FC', marginBottom: 18, display: 'block' }}>
            Download now — It's free
          </span>

          <h2 className="aura-download-title font-bricolage">
            Your person<br />is already<br />on Aura
          </h2>

          <p className="aura-download-desc font-lato">
            Join 2 million verified Indians finding real connections
            through the science of the cosmos. Available on Android &amp; iOS.
          </p>

          <div className="aura-store-badges">
            <motion.a
              href="#"
              className="aura-store-badge"
              whileHover={{ scale: 1.04, y: -2 }}
              whileTap={{ scale: 0.97 }}
            >
              <span className="aura-store-badge-icon">🤖</span>
              <div className="aura-store-badge-text">
                <span className="aura-store-badge-sub font-rubik">GET IT ON</span>
                <span className="aura-store-badge-name font-bricolage">Google Play</span>
              </div>
            </motion.a>

            <motion.a
              href="#"
              className="aura-store-badge"
              whileHover={{ scale: 1.04, y: -2 }}
              whileTap={{ scale: 0.97 }}
            >
              <span className="aura-store-badge-icon">🍎</span>
              <div className="aura-store-badge-text">
                <span className="aura-store-badge-sub font-rubik">DOWNLOAD ON THE</span>
                <span className="aura-store-badge-name font-bricolage">App Store</span>
              </div>
            </motion.a>
          </div>
        </motion.div>

        {/* Right: Phone mockups */}
        <motion.div
          className="aura-download-visual"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.75, delay: 0.2, ease: [0.25, 0.46, 0.45, 0.94] }}
        >
          <motion.div
            className="aura-phone-mockup"
            animate={{ y: [0, -8, 0] }}
            transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
          >
            <img
              src="/assets/playstore_screenshots/screenshot_1.jpg"
              alt="Aura App Screenshot"
            />
          </motion.div>
          <motion.div
            className="aura-phone-mockup"
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
          >
            <img
              src="/assets/playstore_screenshots/screenshot_2.jpg"
              alt="Aura App Screenshot 2"
            />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
