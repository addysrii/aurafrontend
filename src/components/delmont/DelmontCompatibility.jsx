import React from 'react';
import { Heart, Brain, Flame, Moon, Sparkles, MessageCircle, HeartHandshake } from 'lucide-react';

const COMPATIBILITY_ASPECTS = [
  {
    icon: <Heart size={20} />,
    title: 'Love & Relationship Compatibility',
  },
  {
    icon: <Brain size={20} />,
    title: 'Personality & Communication',
  },
  {
    icon: <Flame size={20} />,
    title: 'Chemistry & Attraction',
  },
  {
    icon: <Moon size={20} />,
    title: 'Emotional Compatibility',
  },
  {
    icon: <Sparkles size={20} />,
    title: 'Energy & Connection',
  },
  {
    icon: <MessageCircle size={20} />,
    title: 'Communication Styles',
  },
  {
    icon: <HeartHandshake size={20} />,
    title: 'Long-Term Relationship Potential',
  },
];

export default function DelmontCompatibility({ onJoinClick }) {
  return (
    <section className="delmont-section" id="compatibility" style={{ background: 'var(--delmont-bg-elevated)' }}>
      <div className="delmont-container">
        {/* Header */}
        <div style={{ textAlign: 'center', maxWidth: '760px', margin: '0 auto 60px' }}>
          <div className="delmont-hero-pill" style={{ marginBottom: '16px' }}>
            <span className="delmont-hero-pill-dot" />
            <span>Astrological Compatibility</span>
          </div>

          <h2 className="delmont-title">
            Your birth chart. Your compatibility. <em>Your Aura.</em>
          </h2>

          <p className="delmont-text">
            Your birth details can reveal more than just your zodiac sign. Aura uses astrological insights to help you explore aspects of compatibility such as:
          </p>
        </div>

        {/* 7 Dimensions Cards Grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
          gap: '20px',
          maxWidth: '1080px',
          margin: '0 auto'
        }}>
          {COMPATIBILITY_ASPECTS.map((item) => (
            <div 
              key={item.title} 
              className="delmont-feature-card"
              onClick={onJoinClick}
              style={{ 
                display: 'flex', 
                alignItems: 'center', 
                gap: '16px', 
                padding: '20px 24px',
                cursor: 'pointer' 
              }}
            >
              <div className="delmont-step-icon">
                {item.icon}
              </div>
              <strong style={{ fontSize: '1rem', color: 'var(--delmont-cream)', fontWeight: 500 }}>
                {item.title}
              </strong>
            </div>
          ))}
        </div>

        <p style={{
          textAlign: 'center',
          marginTop: '48px',
          fontSize: '1.05rem',
          color: 'var(--delmont-cream-muted)',
          fontStyle: 'italic'
        }}>
          Discover what your stars say about your connection.
        </p>
      </div>
    </section>
  );
}
