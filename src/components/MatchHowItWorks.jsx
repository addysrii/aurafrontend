import React from 'react';
import { User, Compass, Search, MessageCircle } from 'lucide-react';

const STEPS = [
  {
    step: '01',
    title: 'Create Your Aura',
    desc: 'Build your profile and share the details that make you, you.',
    icon: <User size={26} strokeWidth={1.8} />,
    screenImg: '/aura/app_screens/screen-1.webp',
    screenCaption: 'Create Your Aura',
  },
  {
    step: '02',
    title: 'Discover Your Compatibility',
    desc: 'Aura uses astrological insights to help you understand potential compatibility with other users.',
    icon: <Compass size={26} strokeWidth={1.8} />,
    screenImg: '/aura/app_screens/screen-2.webp',
    screenCaption: 'Discover Your Compatibility',
  },
  {
    step: '03',
    title: 'Find Your Connection',
    desc: 'Explore profiles and discover people who may align with your energy and relationship preferences.',
    icon: <Search size={26} strokeWidth={1.8} />,
    screenImg: '/aura/app_screens/screen-3.webp',
    screenCaption: 'Find Your Connection',
  },
  {
    step: '04',
    title: 'Start Something Real',
    desc: 'Connect, chat, and see where the chemistry takes you.',
    icon: <MessageCircle size={26} strokeWidth={1.8} />,
    screenImg: '/aura/app_screens/screen-4.webp',
    screenCaption: 'Start Something Real',
  },
];

export default function MatchHowItWorks({ onJoin }) {
  return (
    <section id="how-it-works" className="match-section">
      <div className="match-section-head">
        <span className="match-step-tag" style={{ color: 'var(--aura-gold)' }}>How Aura Works</span>
        <h2 className="match-section-title" style={{ marginTop: 6 }}>Four steps to something real.</h2>
        <p className="match-section-subtitle">
          Your story starts with a match. Where it goes is up to you.
        </p>
      </div>

      <div className="match-steps-flow">
        {STEPS.map((item, index) => (
          <div 
            key={item.step} 
            className="match-step-col"
            onClick={() => onJoin && onJoin(item.title)}
            style={{ cursor: 'pointer' }}
          >
            {/* Step Icon Badge */}
            <div className="match-step-icon-wrap" style={{ background: 'var(--aura-gold-light)', color: '#976C2E' }}>
              {item.icon}
            </div>

            {/* Step Indicator */}
            <span className="match-step-tag" style={{ color: 'var(--aura-gold)' }}>{item.step}</span>

            {/* Step Title */}
            <h3 className="match-step-title">{item.title}</h3>

            {/* Step Description */}
            <p className="match-step-desc">{item.desc}</p>

            {/* Authentic App Screen Preview matching step exactly */}
            <div className="match-step-app-thumb" title={`Aura App Screen: ${item.screenCaption}`}>
              <img src={item.screenImg} alt={item.title} loading="lazy" />
            </div>

            {/* Connecting Curved Dotted Arrow (between steps 1-2, 2-3, 3-4) */}
            {index < STEPS.length - 1 && (
              <svg 
                className="match-step-arrow" 
                viewBox="0 0 64 24" 
                fill="none" 
                xmlns="http://www.w3.org/2000/svg"
              >
                <path 
                  d="M2 14C18 3 44 24 60 10" 
                  stroke="var(--aura-gold)" 
                  strokeWidth="1.75" 
                  strokeDasharray="3 3.5" 
                  strokeLinecap="round" 
                />
                <path 
                  d="M55 7L61 10L57 15" 
                  stroke="var(--aura-gold)" 
                  strokeWidth="1.75" 
                  strokeLinecap="round" 
                  strokeLinejoin="round" 
                />
              </svg>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
