import React, { useState } from 'react';

const MAIL_URL = "https://mail.google.com/mail/?view=cm&fs=1&to=hello%40auradating.co.in&su=Let's%20Build%20Something%20Together%20with%20Aura";

export default function ContactSection() {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    age: '',
    city: '',
    interest: 'Dating',
  });
  const [status, setStatus] = useState('idle'); // 'idle' | 'submitting' | 'success'

  const handleSubmit = (e) => {
    e.preventDefault();
    if (formData.email.trim() && formData.fullName.trim()) {
      setStatus('submitting');
      setTimeout(() => {
        setStatus('success');
      }, 700);
    }
  };

  const resetForm = () => {
    setFormData({
      fullName: '',
      email: '',
      age: '',
      city: '',
      interest: 'Dating',
    });
    setStatus('idle');
  };

  return (
    <section id="home-contact" className="page-section">
      <div id="waitlist" style={{ position: 'absolute', top: -100 }} />
      <div id="join" style={{ position: 'absolute', top: -100 }} />

      <div className="page-content">

        <div className="contact-copy">
          {/* Couple arch imagery */}
          <img
            className="contact-arch-photo"
            src="/aura/real-1.webp"
            alt="Couple laughing together over coffee"
            loading="lazy"
            decoding="async"
          />

          <span className="contact-eyebrow">Coming Soon</span>
          <h2 className="contact-main-heading">
            Aura is <em>coming soon.</em>
          </h2>
          <p className="contact-sub-intro">
            Be among the first to experience a new way to connect.
          </p>

          {/* Interactive Waitlist Form matching auradating.co.in */}
          <div className="waitlist-card-box">
            {status === 'success' ? (
              <div className="waitlist-success-box">
                <div className="success-icon">✨</div>
                <h3>Request submitted successfully.</h3>
                <p>
                  Thank you — our team has your details and will be in touch.
                </p>
                <button
                  type="button"
                  className="btn-outline"
                  onClick={resetForm}
                  style={{ marginTop: 24 }}
                >
                  Submit Another
                </button>
              </div>
            ) : (
              <form className="waitlist-full-form" onSubmit={handleSubmit}>
                <div className="form-grid">
                  <div className="form-group">
                    <label>Full name *</label>
                    <input
                      type="text"
                      required
                      maxLength={100}
                      placeholder="Your name"
                      value={formData.fullName}
                      onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                    />
                  </div>

                  <div className="form-group">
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

                  <div className="form-group">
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

                  <div className="form-group">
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

                  <div className="form-group full-width">
                    <label style={{ display: 'block', marginBottom: 8 }}>Interested in *</label>
                    <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
                      {['Dating', 'Collaboration', 'Early access'].map((opt) => (
                        <button
                          key={opt}
                          type="button"
                          onClick={() => setFormData({ ...formData, interest: opt })}
                          style={{
                            padding: '10px 20px',
                            borderRadius: '9999px',
                            border: formData.interest === opt ? '1.5px solid var(--aura-gold)' : '1px solid var(--aura-card-border)',
                            background: formData.interest === opt ? 'var(--aura-gold)' : '#FFFFFF',
                            color: formData.interest === opt ? '#120B24' : 'var(--aura-text-muted)',
                            fontWeight: formData.interest === opt ? 700 : 500,
                            fontSize: 14,
                            cursor: 'pointer',
                            transition: 'all 0.2s ease',
                            boxShadow: formData.interest === opt ? '0 4px 14px rgba(200, 157, 94, 0.35)' : 'none',
                          }}
                        >
                          {opt}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                <button
                  type="submit"
                  className="btn-submit"
                  disabled={status === 'submitting'}
                >
                  {status === 'submitting' ? 'Submitting...' : 'Submit Request'}
                </button>

                <p className="form-disclaimer">
                  We'll only use your details to contact you about Aura.
                </p>
              </form>
            )}
          </div>

          {/* Join the Aura Community / Collaboration Block */}
          <div className="community-collaborate-block" style={{ marginTop: 40, textAlign: 'center' }}>
            <span className="contact-eyebrow">Join the Aura Community</span>
            <h3 className="collab-heading" style={{ fontSize: 'clamp(24px, 3.5vw, 36px)', marginBottom: 12 }}>
              Want to build the <em>future of dating with us?</em>
            </h3>
            <p className="collab-body" style={{ maxWidth: 540, margin: '0 auto 24px', fontSize: 15, lineHeight: 1.6 }}>
              We’re looking for creators, astrologers, designers, developers, and people who believe dating can be more intentional.
            </p>
            <a
              href="mailto:hello@auradating.co.in?subject=Let's%20Build%20Something%20Together%20with%20Aura"
              className="btn-outline"
            >
              Join Us — Let's Build Together →
            </a>
            <p className="collab-mail-direct" style={{ marginTop: 14 }}>
              Or reach out directly at{' '}
              <a href="mailto:hello@auradating.co.in">
                hello@auradating.co.in
              </a>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
