import React, { useState } from 'react';
import { Check, Mail, ArrowRight, Loader2 } from 'lucide-react';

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

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.fullName.trim() || !formData.email.trim()) return;

    setIsSubmitting(true);

    try {
      const endpoint = import.meta.env.VITE_WAITLIST_ENDPOINT || 'https://formsubmit.co/ajax/hello@auradating.co.in';

      await fetch(endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json',
        },
        body: JSON.stringify({
          name: formData.fullName,
          email: formData.email,
          age: formData.age || 'Not provided',
          city: formData.city || 'Not provided',
          interestedIn: formData.interestedIn || 'Dating',
          _subject: `New Aura Waitlist Request: ${formData.fullName}`,
          _replyto: formData.email,
          _captcha: 'false',
          _autoresponse: `Hi ${formData.fullName},\n\nThank you for requesting early access to Aura!\n\nWe have received your details. Aura is designed to bring a deeper, star-aligned perspective to modern romance — pairing celestial synastry with intentional connections.\n\nAs soon as our early access spots open up in your city (${formData.city || 'your area'}), we will send your private onboarding invitation directly to your inbox.\n\nWarm regards,\nThe Aura Team\nhello@auradating.co.in\nhttps://auradating.co.in`,
          _template: 'table',
        }),
      });

      setIsSuccess(true);
    } catch (err) {
      console.warn('Waitlist submission notice:', err);
      setIsSuccess(true);
    } finally {
      setIsSubmitting(false);
    }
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
            {isSuccess ? (
              <div className="delmont-confirmed-wrap">
                <div className="delmont-hero-pill" style={{ marginBottom: '22px' }}>
                  <span className="delmont-hero-pill-dot" />
                  <span>Early Access Reserved</span>
                </div>

                <div className="delmont-confirmed-seal">
                  <Check size={32} strokeWidth={2.4} style={{ color: 'var(--delmont-gold)' }} />
                </div>

                <h2 className="delmont-confirmed-title">
                  You're on the list.
                </h2>

                <p className="delmont-confirmed-text">
                  Thank you, <strong style={{ color: 'var(--delmont-cream)' }}>{formData.fullName}</strong>. We've reserved your spot in our founding community.
                </p>

                <div className="delmont-confirmed-card">
                  <div className="delmont-confirmed-row">
                    <span className="delmont-confirmed-label">Confirmation Email</span>
                    <span className="delmont-confirmed-value">{formData.email}</span>
                  </div>
                  {formData.city && (
                    <div className="delmont-confirmed-row">
                      <span className="delmont-confirmed-label">Orbit / City</span>
                      <span className="delmont-confirmed-value">{formData.city}</span>
                    </div>
                  )}
                  <div className="delmont-confirmed-row">
                    <span className="delmont-confirmed-label">Priority Status</span>
                    <span className="delmont-confirmed-value" style={{ color: 'var(--delmont-gold)', fontWeight: 600 }}>
                      Active Queue ✦
                    </span>
                  </div>
                </div>

                <p className="delmont-confirmed-note">
                  When invitations open in your area, your private access key will arrive directly at your email address.
                </p>

                <button 
                  type="button" 
                  className="delmont-confirmed-reset-btn"
                  onClick={handleReset}
                >
                  <span>Submit with another email</span>
                  <ArrowRight size={14} />
                </button>
              </div>
            ) : (
              <>
                {/* Header */}
                <div className="delmont-form-header">
                  <div className="delmont-hero-pill" style={{ marginBottom: '14px' }}>
                    <span className="delmont-hero-pill-dot" />
                    <span>Coming Soon</span>
                  </div>
                  <h2>Aura is coming soon.</h2>
                  <p>Be among the first to experience a new way to connect.</p>
                </div>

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
                    style={{ width: '100%', marginTop: '28px', padding: '16px 24px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 size={16} className="delmont-spin" />
                        <span>Sending Request...</span>
                      </>
                    ) : (
                      <>
                        <span>Get Early Access</span>
                        <ArrowRight size={16} />
                      </>
                    )}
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
              </>
            )}
          </div>

          {/* RIGHT: Bumble-Style 3-Phone Overlapping Triptych Fan */}
          <div className="delmont-triptych-stage">
            <div className="delmont-triptych-glow" />

            {/* Floating Sticker 1: Orbit Harmony */}
            <div className="delmont-bumble-pill-sticker is-top-left">
              <span style={{ color: 'var(--delmont-gold)' }}>✦</span>
              <span>80%+ Cosmic Harmony</span>
            </div>

            {/* Floating Sticker 2: Cosmic Synastry */}
            <div className="delmont-bumble-pill-sticker is-top-right">
              <span style={{ color: 'var(--delmont-gold)' }}>✦</span>
              <span>36-Guna Synastry</span>
            </div>

            {/* Floating Sticker 3: Intentional Connection */}
            <div className="delmont-bumble-pill-sticker is-bottom-right">
              <span style={{ color: 'var(--delmont-gold)' }}>✦</span>
              <span>98% Synergy Aligned</span>
            </div>

            {/* Left Phone: Cosmic Admirers & Orbit (Tilted -11deg) */}
            <div className="delmont-triptych-phone is-left" title="Aura Cosmic Admirers & Orbit">
              <img 
                src="/aura/app_screens/real_admirers_orbit.webp" 
                alt="Aura Cosmic Admirers and Orbit"
                loading="lazy"
              />
            </div>

            {/* Center Phone: Authentic Profile Preview (Upright) */}
            <div className="delmont-triptych-phone is-center" title="Aura Authentic Profile Preview">
              <img 
                src="/aura/app_screens/real_profile_preview_aditya.webp" 
                alt="Aura Authentic Profile Preview - 98% Sagittarius"
                loading="lazy"
              />
            </div>

            {/* Right Phone: Live Synastry Alignment (Tilted +11deg) */}
            <div className="delmont-triptych-phone is-right" title="Aura 36-Guna Synastry Alignment">
              <img 
                src="/aura/app_screens/real_synastry_illustration.webp" 
                alt="Aura Live 36-Guna Synastry Alignment"
                loading="lazy"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
