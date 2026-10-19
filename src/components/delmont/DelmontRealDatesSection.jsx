import React from 'react';
import { ArrowRight } from 'lucide-react';

export default function DelmontRealDatesSection({ onApplyClick }) {
  return (
    <section className="delmont-trips delmont-section" id="experiences">
      <div className="delmont-split">
        {/* Left Column */}
        <div className="delmont-split-info">
          <h2 className="delmont-title">
            Real dates.<br />
            <em>Connections beyond the screen</em>
          </h2>

          <div className="delmont-text">
            <p>
              Aura does not trap you in endless, ghost-ridden chat loops. Our app is intentionally designed to facilitate real-world dates once cosmic synastry has proven strong chemistry.
            </p>
            <p>
              From personalized venue recommendations that match both of your elemental preferences — quiet wine bars for Water signs, energetic cultural exhibits for Fire signs — to seamless date coordination, Aura makes meeting in person effortless and memorable.
            </p>
          </div>

          <button 
            type="button" 
            className="delmont-btn delmont-btn-primary"
            onClick={onApplyClick}
            style={{ marginTop: '16px' }}
          >
            Get Early Access <ArrowRight size={17} />
          </button>
        </div>

        {/* Right Column: Editorial visual */}
        <div className="delmont-petals-media">
          <img 
            src="/aura/real-2.webp" 
            alt="Real world date in an intimate setting" 
            loading="lazy"
            style={{ height: '480px' }}
          />
        </div>
      </div>
    </section>
  );
}
