import React from 'react';
import { ShieldCheck, Sparkles, ChevronRight } from 'lucide-react';

export default function MatchFeaturesRow({ onJoin, onTrustDetails, onSimpleDetails }) {
  return (
    <section className="match-mid-section">
      {/* 1. Centered Midnight Obsidian Pill CTA (Screenshot 2 Top) */}
      <div className="match-mid-cta-wrap">
        <button 
          type="button"
          className="match-mid-cta-btn"
          onClick={() => onJoin && onJoin('Love Story CTA')}
          style={{ background: 'var(--match-navy)', color: '#FFFFFF' }}
        >
          <span>Start Writing Your Love Story</span>
          <ChevronRight size={18} strokeWidth={2.2} color="var(--aura-gold)" />
        </button>
      </div>

      {/* 2. Two Feature Cards Row (Screenshot 2 Middle with Authentic App Screens) */}
      <div className="match-feature-duo-grid">
        {/* Card 1: Trust & Safety */}
        <div className="match-feature-card">
          <div 
            className="match-feature-illus-wrap" 
            style={{ 
              width: 160, 
              height: 270, 
              borderRadius: 24, 
              overflow: 'hidden', 
              boxShadow: '0 12px 28px rgba(0,0,0,0.18)', 
              border: '5px solid #1C1628',
              flexShrink: 0,
            }}
          >
            <img 
              src="/aura/app_screens/screen-4.webp" 
              alt="Aura AI Safe Chat & Thoughtful Openers" 
              className="match-feature-illus-img"
              style={{ objectPosition: 'top' }}
              loading="lazy"
            />
          </div>
          <div className="match-feature-info">
            <div className="match-feature-badge-icon" style={{ background: 'var(--aura-gold-light)', color: '#976C2E' }}>
              <ShieldCheck size={22} strokeWidth={2} />
            </div>
            <h3 className="match-feature-card-title">Trust, Safety & AI Openers</h3>
            <p className="match-feature-card-p">
              Your safety is our priority. Every profile is verified, and our intelligent astrological prompts ensure your conversations start comfortably and respectfully.
            </p>
            <button 
              type="button"
              className="match-feature-card-link"
              onClick={onTrustDetails || (() => onJoin && onJoin('Trust and Safety'))}
              style={{ color: '#976C2E' }}
            >
              <span>Explore Chat & Safety</span>
              <ChevronRight size={16} strokeWidth={2.5} />
            </button>
          </div>
        </div>

        {/* Card 2: Simple Usage & Synastry */}
        <div className="match-feature-card">
          <div 
            className="match-feature-illus-wrap" 
            style={{ 
              width: 160, 
              height: 270, 
              borderRadius: 24, 
              overflow: 'hidden', 
              boxShadow: '0 12px 28px rgba(0,0,0,0.18)', 
              border: '5px solid #1C1628',
              flexShrink: 0,
            }}
          >
            <img 
              src="/aura/app_screens/screen-2.webp" 
              alt="Vedic Janma Kundali & Astrological Compatibility" 
              className="match-feature-illus-img"
              style={{ objectPosition: 'top' }}
              loading="lazy"
            />
          </div>
          <div className="match-feature-info">
            <div className="match-feature-badge-icon" style={{ background: 'var(--aura-gold-light)', color: '#976C2E' }}>
              <Sparkles size={22} strokeWidth={2} />
            </div>
            <h3 className="match-feature-card-title">Vedic Kundali & Simple Usage</h3>
            <p className="match-feature-card-p">
              No complicated astrology jargon. Aura calculates your planetary placements, Lagna chart, and elemental resonance, delivering intuitive compatibility scores at your fingertips.
            </p>
            <button 
              type="button"
              className="match-feature-card-link"
              onClick={onSimpleDetails || (() => onJoin && onJoin('Simple Usage'))}
              style={{ color: '#976C2E' }}
            >
              <span>View Birth Chart Details</span>
              <ChevronRight size={16} strokeWidth={2.5} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
