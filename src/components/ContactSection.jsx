import React, { useState } from 'react';
import { BOTANICALS } from '../constants/botanicals';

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
        {/* Botanical floral embellishments framing waitlist form */}
        <div className="flowers-box">
          <img
            id="home-contact-flower-1"
            className="about-flowers left"
            alt=""
            src={BOTANICALS.tulipStem}
          />
          <img
            id="home-contact-flower-2"
            className="about-flowers right"
            alt=""
            src={BOTANICALS.lilyFlower}
          />
          <img
            id="home-contact-flower-3"
            className="about-flowers left"
            alt=""
            src={BOTANICALS.promisePetals}
          />
        </div>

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
            Be among the first to experience a new way to connect. Unbound by endless swiping, we're bringing astrology and intentional connection together.
          </p>

          {/* Interactive Waitlist Form matching auradating.co.in */}
          <div className="waitlist-card-box">
            {status === 'success' ? (
              <div className="waitlist-success-box">
                <div className="success-icon">✨</div>
                <h3>Request submitted successfully.</h3>
                <p>
                  Thank you — our team has your details and will be in touch with early access!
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
                    <label>Interested in</label>
                    <select
                      value={formData.interest}
                      onChange={(e) => setFormData({ ...formData, interest: e.target.value })}
                    >
                      <option value="Dating">Dating</option>
                      <option value="Early Access">Early Access</option>
                    </select>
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
          <div className="community-collaborate-block">
            <span className="contact-eyebrow">Join the Aura Community</span>
            <h3 className="collab-heading">
              Let's build <em>something together.</em>
            </h3>
            <p className="collab-body">
              Aura is being built with people, not just for people. Whether you're interested in collaborating, partnering with us, working with our team, creating something meaningful together, or simply have an idea that could make Aura better — we'd love to hear from you.
            </p>
            <p className="collab-subtext">
              Have an idea? Want to collaborate? Let's talk.
            </p>
            <a
              href={MAIL_URL}
              target="_blank"
              rel="noreferrer"
              className="btn-outline"
            >
              Join Us — Let's Build Together →
            </a>
            <p className="collab-mail-direct">
              Or write to us at{' '}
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
