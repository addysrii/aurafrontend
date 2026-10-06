import React from 'react';
import { motion } from 'framer-motion';

export default function AuraFooter() {
  return (
    <footer className="aura-footer">
      <div className="aura-footer-inner">
        <div className="aura-footer-top">
          {/* Brand */}
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 14 }}>
              <img
                src="/assets/splash_logo_white.png"
                alt="Aura"
                style={{ height: 32, objectFit: 'contain' }}
              />
            </div>
            <p className="aura-footer-brand-desc font-lato">
              Aura is India's first cosmic dating app — combining real astrological synastry with biometric verification to create meaningful, verified connections.
            </p>
            <div className="aura-footer-badge font-rubik">
              ✦ 100% Verified Profiles · No Bots · No Catfish
            </div>
          </div>

          {/* Links */}
          <div className="aura-footer-links-grid">
            <div className="aura-footer-col">
              <h5>PRODUCT</h5>
              <a href="#how-it-works">How it works</a>
              <a href="#synastry">Synastry engine</a>
              <a href="#safety">Safety</a>
              <a href="#download">Download</a>
            </div>
            <div className="aura-footer-col">
              <h5>SUPPORT</h5>
              <a href="#">Help Centre</a>
              <a href="#">Community guidelines</a>
              <a href="#">Report a profile</a>
              <a href="#">Contact us</a>
            </div>
            <div className="aura-footer-col">
              <h5>LEGAL</h5>
              <a href="#">Privacy Policy</a>
              <a href="#">Terms of Service</a>
              <a href="#">Cookie Policy</a>
              <a href="#">DPDP Compliance</a>
            </div>
          </div>
        </div>

        <div className="aura-footer-divider" />

        <div className="aura-footer-bottom">
          <p className="aura-footer-copy font-rubik">
            © {new Date().getFullYear()} Aura Technologies Pvt. Ltd. All rights reserved.
          </p>
          <div className="aura-footer-socials">
            {['𝕏', 'in', 'IG', 'YT'].map((icon) => (
              <a key={icon} href="#" className="aura-social-link font-rubik">{icon}</a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
