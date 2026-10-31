import React from 'react';
import { Compass, UserCheck, Sparkles } from 'lucide-react';

export default function DelmontVettedSection() {
  return (
    <section className="delmont-vetted delmont-section" id="vetted">
      <div className="delmont-split">
        {/* Left Column: Text & 3 Badges */}
        <div className="delmont-split-info">
          <h2 className="delmont-title">
            Astrology meets intention.<br />
            <em>Dating with depth.</em>
          </h2>

          <div className="delmont-text">
            <p>
              Aura was built for people who are tired of superficial swipe culture and want genuine, intentional relationships. Every profile is backed by precise birth chart coordinates and verified identity.
            </p>
            <p>
              Instead of guessing someone’s personality from a couple of photos, Aura gives you deep insight into emotional resonance, communication styles, and natural chemistry before you even send a first message.
            </p>
          </div>

          <div className="delmont-features">
            <div className="delmont-feature-card">
              <small>
                <span>01</span>
                <Compass size={20} />
              </small>
              <strong>Verified Birth Charts</strong>
            </div>

            <div className="delmont-feature-card">
              <small>
                <span>02</span>
                <UserCheck size={20} />
              </small>
              <strong>Authentic Profiles</strong>
            </div>

            <div className="delmont-feature-card">
              <small>
                <span>03</span>
                <Sparkles size={20} />
              </small>
              <strong>True Synastry</strong>
            </div>
          </div>
        </div>

        {/* Right Column: Dual Phone Mockups */}
        <div className="delmont-split-phones">
          <div className="delmont-phone-card is-back">
            <img 
              src="/aura/app_screens/create_aura_welcome.webp" 
              alt="Aura Welcome & Create Your Aura" 
              loading="lazy"
            />
          </div>

          <div className="delmont-phone-card is-front">
            <img 
              src="/aura/app_screens/real_chat_veronica.webp" 
              alt="Aura Aligned Chat Connection" 
              loading="lazy"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
