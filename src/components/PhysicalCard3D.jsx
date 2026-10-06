import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Wifi } from 'lucide-react';

export default function PhysicalCard3D() {
  const [isFlipped, setIsFlipped] = useState(false);
  const [rotateX, setRotateX] = useState(0);
  const [rotateY, setRotateY] = useState(0);

  const handleMouseMove = (e) => {
    const card = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - card.left - card.width / 2;
    const y = e.clientY - card.top - card.height / 2;
    setRotateX(-y * 0.06);
    setRotateY(x * 0.06);
  };

  const handleMouseLeave = () => {
    setRotateX(0);
    setRotateY(0);
  };

  return (
    <div className="physical-card-perspective-stage">
      <div 
        className="physical-card-container"
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        onClick={() => setIsFlipped(!isFlipped)}
        title="Click to flip card"
      >
        <motion.div 
          className="physical-card-flipper"
          animate={{
            rotateY: isFlipped ? 180 : rotateY,
            rotateX: rotateX,
          }}
          transition={{
            type: "spring",
            stiffness: 260,
            damping: 24
          }}
        >
          {/* FRONT OF THE PHYSICAL CARD */}
          <div className="card-face card-front">
            {/* Holographic Iridescent Shimmer */}
            <div className="card-hologram-shimmer"></div>

            {/* Top Row: Chip & Contactless */}
            <div className="card-front-top">
              <div className="emv-chip">
                <div className="chip-line horizontal"></div>
                <div className="chip-line vertical"></div>
              </div>
              <Wifi size={24} className="contactless-icon" />
            </div>

            {/* Middle: Constellation & Aura Logo */}
            <div className="card-front-middle">
              <div className="card-constellation-graphic">
                <svg width="90" height="90" viewBox="0 0 100 100" fill="none">
                  <circle cx="50" cy="50" r="44" stroke="rgba(255,255,255,0.25)" strokeWidth="1" strokeDasharray="3 3"/>
                  <circle cx="50" cy="50" r="32" stroke="rgba(211,10,215,0.4)" strokeWidth="1"/>
                  <circle cx="50" cy="50" r="18" stroke="rgba(255,255,255,0.3)" strokeWidth="1"/>
                  <circle cx="50" cy="6" r="3" fill="#D30AD7"/>
                  <circle cx="94" cy="50" r="3" fill="#FFFFFF"/>
                  <circle cx="50" cy="94" r="3" fill="#D30AD7"/>
                  <circle cx="6" cy="50" r="3" fill="#FFFFFF"/>
                </svg>
              </div>
              <div className="card-brand-display">
                <span className="card-brand-name font-bricolage">aura</span>
                <span className="card-tier-label">BLACK EDITION</span>
              </div>
            </div>

            {/* Bottom: Card Number & Details */}
            <div className="card-front-bottom">
              <div className="card-number font-rubik">
                <span>5428</span>
                <span>8391</span>
                <span>4029</span>
                <span>7163</span>
              </div>
              <div className="card-holder-row">
                <div className="card-meta">
                  <span className="meta-label">CARDHOLDER</span>
                  <span className="meta-val font-bricolage">AAROHI VERMA</span>
                </div>
                <div className="card-meta">
                  <span className="meta-label">ZODIAC SYNASTRY</span>
                  <span className="meta-val font-bricolage">♌ LEO • 98%</span>
                </div>
                <div className="card-network-logo font-bricolage">
                  <span>aura</span>
                </div>
              </div>
            </div>
          </div>

          {/* BACK OF THE PHYSICAL CARD */}
          <div className="card-face card-back">
            {/* Magnetic Stripe */}
            <div className="magnetic-stripe"></div>

            {/* Signature & CVV Strip */}
            <div className="signature-cvv-row">
              <div className="signature-strip font-rubik">
                Aarohi Verma • Cosmic Synastry
              </div>
              <div className="cvv-box font-rubik">
                <span>941</span>
              </div>
            </div>

            {/* Back Details */}
            <div className="card-back-text">
              <p>This card is issued by Aura Cosmic Technologies. Powered by precision ephemeris algorithms. 100% verified biometrics.</p>
              <div className="card-back-hologram">
                <Sparkles size={18} color="#D30AD7" />
                <span className="font-bricolage">AUTHENTIC CELESTIAL PASS</span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      <div className="card-flip-prompt">
        <span className="font-rubik">CLICK TO FLIP CARD ⟲</span>
      </div>
    </div>
  );
}
