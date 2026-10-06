import React, { useState } from 'react';

export default function ContactModal({ isOpen, onClose, defaultTopic = '' }) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    birthDate: '',
    zodiac: '',
    city: '',
    preference: defaultTopic || '',
  });
  const [sent, setSent] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    setSent(true);
    setTimeout(() => {
      setSent(false);
      onClose();
    }, 2800);
  };

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose} aria-label="Close">
          ✕
        </button>

        {sent ? (
          <div style={{ textAlign: 'center', padding: '60px 0' }}>
            <h3><em>You’re on the list ✨</em></h3>
            <p style={{ marginTop: 16, color: 'var(--color-charcoal)' }}>
              Thank you for taking the first step. We’ll notify you as soon as early access opens in your city.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit}>
            <div style={{ textAlign: 'center', marginBottom: 30 }}>
              <h4>Aura is Coming Soon</h4>
              <h3 style={{ marginTop: 10 }}><em>Join the Waitlist</em></h3>
              <p style={{ color: '#5A5450', marginTop: 8, fontSize: 15 }}>
                Be among the first to experience astrology-guided intentional dating.
              </p>
            </div>

            <div className="form-field">
              <label>Your Name *</label>
              <input
                required
                placeholder="e.g. Maya Sharma"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              />
            </div>

            <div className="form-field">
              <label>Email Address *</label>
              <input
                type="email"
                required
                placeholder="maya@example.com"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              />
            </div>

            <div className="form-field">
              <label>Date of Birth or Zodiac Sign</label>
              <input
                placeholder="e.g. October 24 / Scorpio"
                value={formData.birthDate}
                onChange={(e) => setFormData({ ...formData, birthDate: e.target.value })}
              />
            </div>

            <div className="form-field">
              <label>City / Location</label>
              <input
                placeholder="e.g. Mumbai, Delhi, Bengaluru, London"
                value={formData.city}
                onChange={(e) => setFormData({ ...formData, city: e.target.value })}
              />
            </div>

            <p style={{ fontSize: 13, color: '#7a736d', marginBottom: 24, textAlign: 'center' }}>
              We'll only use your details to contact you about Aura. No spam, ever.
            </p>

            <div style={{ textAlign: 'center' }}>
              <button type="submit" className="btn-outline">
                Join the Waitlist
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
