import React from 'react';
import { Sparkles, Shield, Lock, EyeOff, Cpu, Compass, HeartHandshake, CheckCircle2 } from 'lucide-react';

const bentoFeatures = [
  {
    icon: <Cpu className="text-purple" size={24} />,
    title: "NASA JPL Ephemeris Math",
    tagline: "Not newspaper horoscopes. Real celestial mechanics.",
    description: "Our matching engine plots the exact coordinates of planets at the minute and latitude of your birth. We compute real synastry aspects — trines, sextiles, and conjunctions.",
    badge: "PRECISION ENGINE",
    colSpan: "span-2"
  },
  {
    icon: <Shield className="text-cyan" size={24} />,
    title: "100% Verified Humans",
    tagline: "Biometric 3D liveness detection on signup.",
    description: "Every account is face-verified using depth analysis. No stock photos, no AI deepfakes, no catfish profiles.",
    badge: "ZERO BOT GUARANTEE",
    colSpan: "span-1"
  },
  {
    icon: <Lock className="text-pink" size={24} />,
    title: "End-to-End Privacy",
    tagline: "Your birth data is encrypted and strictly protected.",
    description: "We never sell your sensitive personal data or location coordinates to third-party ad networks. You control who sees your chart.",
    badge: "PRIVACY FIRST",
    colSpan: "span-1"
  },
  {
    icon: <HeartHandshake className="text-gold" size={24} />,
    title: "Cosmic Compatibility Reports",
    tagline: "Comprehensive breakdowns before the first hello.",
    description: "Gain deep psychological clarity on communication hurdles, romantic attraction, and longevity scores with an interactive 4-page synergy dossier on every match.",
    badge: "DEEP CHEMISTRY",
    colSpan: "span-2"
  }
];

export default function FeatureShowcase() {
  return (
    <section id="features" className="features-section">
      <div className="section-header-centered">
        <div className="section-pill glass-pill">
          <Sparkles size={14} className="text-purple" />
          <span>Architected for Real Dating</span>
        </div>
        <h2 className="section-title">
          Why traditional dating apps fail, <br />
          <span className="gradient-text">and how Aura fixes it.</span>
        </h2>
        <p className="section-subtext">
          Designed with intentionality. Every feature is crafted to foster genuine intimacy without the burnout.
        </p>
      </div>

      {/* Bento Grid Layout */}
      <div className="bento-features-grid">
        {bentoFeatures.map((feat, index) => (
          <div key={index} className={`bento-card glass-card ${feat.colSpan}`}>
            <div className="bento-card-top">
              <div className="bento-icon-wrapper glass-pill">
                {feat.icon}
              </div>
              <span className="bento-badge">{feat.badge}</span>
            </div>

            <h3 className="bento-title">{feat.title}</h3>
            <p className="bento-tagline">{feat.tagline}</p>
            <p className="bento-desc">{feat.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
