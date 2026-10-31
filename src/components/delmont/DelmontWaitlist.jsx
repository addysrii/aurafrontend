import React, { useState } from 'react';
import { Check } from 'lucide-react';

export default function DelmontWaitlist() {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    age: '',
    city: '',
    interestedIn: 'Dating',
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.fullName.trim() || !formData.email.trim()) return;

    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
    }, 600);
  };

  const handleReset = () => {
    setFormData({
      fullName: '',
      email: '',
      age: '',
      city: '',
      interestedIn: 'Dating',
    });
    setIsSuccess(false);
  };

  return (
    <section className="delmont-section" id="waitlist" style={{ background: 'var(--delmont-bg-elevated)', overflow: 'hidden' }}>
      <div className="delmont-container">
        <div className="delmont-bumble-showcase-wrap">
          {/* LEFT: Waitlist Form & Value Proposition */}
          <div className="delmont-apply-box" style={{ maxWidth: '100%', margin: 0 }}>
            {/* Header */}
            <div className="delmont-form-header">
              <div className="delmont-hero-pill" style={{ marginBottom: '14px' }}>
                <span className="delmont-hero-pill-dot" />
                <span>Coming Soon</span>
              </div>
              <h2>Aura is coming soon.</h2>
              <p>Be among the first to experience a new way to connect.</p>
            </div>

            {isSuccess ? (
              <div className="delmont-success-banner">
                <div className="delmont-success-icon">
                  <Check size={36} />
                </div>
                <h3 style={{ fontFamily: 'var(--delmont-font-serif)', fontSize: '1.8rem', marginBottom: '12px', color: 'var(--delmont-cream)' }}>
                  Request submitted successfully.
                </h3>
                <p style={{ color: 'var(--delmont-cream-muted)', maxWidth: '480px', margin: '0 auto 28px', fontSize: '1.05rem' }}>
                  Thank you — our team has your details and will be in touch.
                </p>
                <button 
                  type="button" 
                  className="delmont-btn delmont-btn-light"
                  onClick={handleReset}
                >
                  Submit another request
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit}>
                <div className="delmont-form-grid">
                  <div className="delmont-form-group">
                    <label htmlFor="fullName">Full name</label>
                    <input
                      id="fullName"
                      name="fullName"
                      type="text"
                      required
                      maxLength={100}
                      placeholder="Your name"
                      className="delmont-input"
                      value={formData.fullName}
                      onChange={handleChange}
                    />
                  </div>

                  <div className="delmont-form-group">
                    <label htmlFor="email">Email</label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      required
                      maxLength={255}
                      placeholder="you@example.com"
                      className="delmont-input"
                      value={formData.email}
                      onChange={handleChange}
                    />
                  </div>

                  <div className="delmont-form-group">
                    <label htmlFor="age">Age</label>
                    <input
                      id="age"
                      name="age"
                      type="number"
                      min="18"
                      max="120"
                      placeholder="18+"
                      className="delmont-input"
                      value={formData.age}
                      onChange={handleChange}
                    />
                  </div>

                  <div className="delmont-form-group">
                    <label htmlFor="city">City</label>
                    <input
                      id="city"
                      name="city"
                      type="text"
                      maxLength={120}
                      placeholder="Your city"
                      className="delmont-input"
                      value={formData.city}
                      onChange={handleChange}
                    />
                  </div>

                  <div className="delmont-form-group is-full">
                    <label htmlFor="interestedIn">Interested in</label>
                    <select
                      id="interestedIn"
                      name="interestedIn"
                      className="delmont-select"
                      value={formData.interestedIn}
                      onChange={handleChange}
                    >
                      <option value="Dating">Dating</option>
                      <option value="Early Access">Early Access</option>
                    </select>
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="delmont-btn delmont-btn-primary"
                  style={{ width: '100%', marginTop: '28px', padding: '16px 24px' }}
                >
                  {isSubmitting ? 'Submitting...' : 'Submit Request'}
                </button>

                <p style={{
                  textAlign: 'center',
                  fontSize: '0.82rem',
                  color: 'var(--delmont-cream-dim)',
                  marginTop: '16px',
                  marginBottom: 0
                }}>
                  We'll only use your details to contact you about Aura.
                </p>
              </form>
            )}
          </div>

          {/* RIGHT: Bumble-Style 3-Phone Overlapping Triptych Fan */}
          <div className="delmont-triptych-stage">
            <div className="delmont-triptych-glow" />

            {/* Floating Sticker 1: Vedic Astrology */}
            <div className="delmont-bumble-pill-sticker is-top-left">
              <span style={{ color: 'var(--delmont-gold)' }}>✦</span>
              <span>Pisces Vedic Sun · Sagittarius Moon</span>
            </div>

            {/* Floating Sticker 2: Synastry Milan */}
            <div className="delmont-bumble-pill-sticker is-top-right">
              <span style={{ color: 'var(--delmont-gold)' }}>✦</span>
              <span>36 Guna Ashtakoot Milan</span>
            </div>

            {/* Floating Sticker 3: Intentional Connection */}
            <div className="delmont-bumble-pill-sticker is-bottom-right">
              <span style={{ color: 'var(--delmont-gold)' }}>✦</span>
              <span>Match Your Energy</span>
            </div>

            {/* Left Phone: Birth Chart (Tilted -11deg) */}
            <div className="delmont-triptych-phone is-left" title="Aura Vedic Birth Chart & Janma Kundli">
              <img 
                src="/aura/app_screens/real_birthchart_signs.webp" 
                alt="Aura Vedic Birth Chart & Janma Kundli"
                loading="lazy"
              />
            </div>

            {/* Center Phone: Authentic Profile Discovery (Upright) */}
            <div className="delmont-triptych-phone is-center" title="Aura Authentic Profile Card">
              <img 
                src="/aura/app_screens/real_profile_bar.webp" 
                alt="Aura Profile Discovery Card"
                loading="lazy"
              />
            </div>

            {/* Right Phone: Private Celestial Chat with Veronica (Tilted +11deg) */}
            <div className="delmont-triptych-phone is-right" title="Aura Private Celestial Chat">
              <img 
                src="/aura/app_screens/real_chat_veronica.webp" 
                alt="Aura Private Celestial Chat with Veronica"
                loading="lazy"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
