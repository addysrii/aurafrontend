import React from 'react';
import { ArrowRight } from 'lucide-react';

export default function DelmontSynastrySection({ onApplyClick }) {
  return (
    <section className="delmont-petals delmont-section" id="synastry">
      <div className="delmont-petals-grid">
        {/* Left Column: Info & Numbered List */}
        <div className="delmont-petals-info">
          <h2 className="delmont-title">
            Synastry — where compatibility has <em>real depth</em>
          </h2>

          <div className="delmont-text">
            <p>
              On standard dating apps, a match is just an impulsive swipe based on a photo. On Aura, every connection is grounded in astronomical reality. We calculate the exact mathematical aspects between your natal chart and prospective partners — Sun for core identity, Moon for emotional resonance, Venus for romance, and Mars for physical chemistry.
            </p>
            <p>
              Profiles with strong synastry aspects report higher conversational flow and lasting relational harmony. It is a curated dating experience where compatibility is not guessed — it is understood from the stars.
            </p>
          </div>

          <ul className="delmont-list">
            <li onClick={onApplyClick}>
              <span><small>01</small> Exact natal chart calculation</span>
              <ArrowRight size={18} color="var(--delmont-gold)" />
            </li>
            <li onClick={onApplyClick}>
              <span><small>02</small> Multidimensional synastry scoring</span>
              <ArrowRight size={18} color="var(--delmont-gold)" />
            </li>
            <li onClick={onApplyClick}>
              <span><small>03</small> Natural cosmic conversation sparks</span>
              <ArrowRight size={18} color="var(--delmont-gold)" />
            </li>
          </ul>
        </div>

        {/* Right Column: Editorial Media Frame */}
        <div className="delmont-petals-media">
          <img 
            src="/aura/real-1.webp" 
            alt="Couple sharing a genuine moment of connection" 
            loading="lazy"
          />
        </div>
      </div>
    </section>
  );
}
