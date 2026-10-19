import React from 'react';
import { Heart, UserCheck, Lock } from 'lucide-react';

const REASONS = [
  {
    icon: <Heart size={22} strokeWidth={1.8} />,
    title: 'Real Love Stories',
    desc: 'Thousands of couples have found their happily ever after through our platform. Read their inspiring stories.',
  },
  {
    icon: <UserCheck size={22} strokeWidth={1.8} />,
    title: 'Verified Profiles',
    desc: "Every profile goes through our verification process to ensure you're connecting with real, genuine people.",
  },
  {
    icon: <Lock size={22} strokeWidth={1.8} />,
    title: 'Data Security First',
    desc: 'Your personal information is protected with enterprise-grade encryption and strict privacy policies.',
  },
];

export default function MatchWhyChooseUs({ onJoin }) {
  return (
    <section id="why-choose-us" className="match-why-section">
      <div className="match-why-grid">
        {/* Left Column: Couple Photo with Red/Pink Offset Accent Block (Screenshot 2) */}
        <div className="match-why-photo-wrapper">
          <div className="match-why-accent-block" />
          <div className="match-why-photo-container">
            <img 
              src="/aura/real-4.webp" 
              alt="Romantic couple enjoying candlelit dinner under the twilight sky"
              className="match-why-couple-img"
              loading="lazy"
            />
          </div>
        </div>

        {/* Right Column: Why Choose Us Content & 3 Items */}
        <div className="match-why-content">
          <h2 className="match-why-heading">Why Choose Us?</h2>

          <div className="match-why-list">
            {REASONS.map((item) => (
              <div 
                key={item.title} 
                className="match-why-item"
                onClick={() => onJoin && onJoin(item.title)}
                style={{ cursor: 'pointer' }}
              >
                <div className="match-why-icon-bubble">
                  {item.icon}
                </div>
                <div>
                  <h3 className="match-why-item-title">{item.title}</h3>
                  <p className="match-why-item-desc">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
