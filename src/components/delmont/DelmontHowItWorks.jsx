import React from 'react';
import { User, Compass, Search, MessageCircle } from 'lucide-react';

const STEPS = [
  {
    step: '01',
    title: 'Create Your Aura',
    desc: 'Input your birth details to generate your verified natal chart and planetary coordinates.',
    icon: <User size={22} strokeWidth={1.8} />,
    screenImg: '/aura/app_screens/screen-1.webp',
  },
  {
    step: '02',
    title: 'Discover Compatibility',
    desc: 'Aura computes mathematical synastry across Sun, Moon, and Venus to reveal true harmony.',
    icon: <Compass size={22} strokeWidth={1.8} />,
    screenImg: '/aura/app_screens/screen-2.webp',
  },
  {
    step: '03',
    title: 'Find Your Connection',
    desc: 'Explore curated profiles that align with your energy, relationship intentions, and lifestyle.',
    icon: <Search size={22} strokeWidth={1.8} />,
    screenImg: '/aura/app_screens/screen-3.webp',
  },
  {
    step: '04',
    title: 'Start Something Real',
    desc: 'Spark meaningful conversations tailored to your chart dynamics and take it to a real date.',
    icon: <MessageCircle size={22} strokeWidth={1.8} />,
    screenImg: '/aura/app_screens/screen-4.webp',
  },
];

export default function DelmontHowItWorks({ onStepClick }) {
  return (
    <section className="delmont-how-section delmont-section" id="how-it-works">
      <div className="delmont-container">
        {/* Section Header */}
        <div style={{ textAlign: 'center', maxWidth: '720px', margin: '0 auto 64px' }}>
          <div className="delmont-hero-pill" style={{ marginBottom: '16px' }}>
            <span className="delmont-hero-pill-dot" />
            <span>How Aura Works</span>
          </div>
          <h2 className="delmont-title">
            Four steps to <em>something real</em>
          </h2>
          <p className="delmont-text">
            Your journey starts with celestial alignment. From birth chart calculation to your first real-world date, here is how Aura connects you.
          </p>
        </div>

        {/* 4 Steps Grid */}
        <div className="delmont-how-grid">
          {STEPS.map((item) => (
            <div 
              key={item.step} 
              className="delmont-how-card"
              onClick={onStepClick}
            >
              {/* Top Meta: Step Number & Icon */}
              <div className="delmont-how-card-head">
                <span className="delmont-how-step-num">{item.step}</span>
                <div className="delmont-how-icon-wrap">
                  {item.icon}
                </div>
              </div>

              {/* Text Info */}
              <h3 className="delmont-how-card-title">{item.title}</h3>
              <p className="delmont-how-card-desc">{item.desc}</p>

              {/* App Screen Frame */}
              <div className="delmont-how-screen-wrap">
                <img 
                  src={item.screenImg} 
                  alt={item.title} 
                  loading="lazy" 
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
