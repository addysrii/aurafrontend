import React, { useState } from 'react';

export default function ContactModal({ isOpen, onClose, defaultTopic = '' }) {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    age: '',
    city: '',
    interest: defaultTopic || 'Dating',
  });
  const [status, setStatus] = useState('idle');

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (formData.email.trim() && formData.fullName.trim()) {
      setStatus('submitting');
      setTimeout(() => {
        setStatus('success');
        setTimeout(() => {
          setStatus('idle');
          onClose();
        }, 2500);
      }, 600);
    }
  };

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose} aria-label="Close">
          ✕
        </button>

        {status === 'success' ? (
          <div style={{ textAlign: 'center', padding: '60px 0' }}>
            <h3><em>Request submitted successfully ✨</em></h3>
            <p style={{ marginTop: 16, color: 'var(--color-charcoal)', fontSize: 16 }}>
              Thank you — our team has your details and will be in touch with early access!
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit}>
            <div style={{ textAlign: 'center', marginBottom: 28 }}>
              <span className="contact-eyebrow" style={{ display: 'block', marginBottom: 8 }}>Coming Soon</span>
              <h3><em>Aura is coming soon.</em></h3>
              <p style={{ color: '#5A5450', marginTop: 8, fontSize: 15 }}>
                Be among the first to experience a new way to connect.
              </p>
            </div>

            <div className="form-field">
              <label>Full name *</label>
              <input
                required
                maxLength={100}
                placeholder="Your name"
                value={formData.fullName}
                onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
              />
            </div>

            <div className="form-field">
              <label>Email *</label>
              <input
                type="email"
                required
                maxLength={255}
                placeholder="you@example.com"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              />
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
              <div className="form-field">
                <label>Age *</label>
                <input
                  type="number"
                  required
                  min="18"
                  max="120"
                  placeholder="18+"
                  value={formData.age}
                  onChange={(e) => setFormData({ ...formData, age: e.target.value })}
                />
              </div>

              <div className="form-field">
                <label>City *</label>
                <input
                  type="text"
                  required
                  maxLength={120}
                  placeholder="Your city"
                  value={formData.city}
                  onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                />
              </div>
            </div>

            <div className="form-field">
              <label>Interested in</label>
              <select
                value={formData.interest}
                onChange={(e) => setFormData({ ...formData, interest: e.target.value })}
                style={{
                  width: '100%',
                  padding: '14px 16px',
                  background: '#F9F7ED',
                  border: '1px solid rgba(225, 113, 86, 0.25)',
                  borderRadius: 12,
                  fontFamily: 'var(--font-sans)',
                  fontSize: 15,
                  outline: 'none',
                }}
              >
                <option value="Dating">Dating</option>
                <option value="Early Access">Early Access</option>
              </select>
            </div>

            <p style={{ fontSize: 13, color: '#7a736d', marginBottom: 20, textAlign: 'center' }}>
              We'll only use your details to contact you about Aura.
            </p>

            <div style={{ textAlign: 'center' }}>
              <button
                type="submit"
                className="btn-outline"
                disabled={status === 'submitting'}
                style={{ width: '100%' }}
              >
                {status === 'submitting' ? 'Submitting...' : 'Submit Request'}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
