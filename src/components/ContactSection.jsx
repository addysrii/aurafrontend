import React, { useState } from 'react';

const MAIL_URL = "https://mail.google.com/mail/?view=cm&fs=1&to=hello%40auradating.co.in&su=Let's%20Build%20Something%20Together%20with%20Aura";

export default function ContactSection({ onJoin }) {
  const [email, setEmail] = useState('');
  const [joined, setJoined] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (email.trim()) {
      setJoined(true);
      setTimeout(() => {
        setEmail('');
        setJoined(false);
      }, 4000);
    }
  };

  return (
    <section id="home-contact" className="page-section">
      <div className="page-content">
        <div className="contact-copy">
          <img
            className="contact-arch-photo"
            src="/aura/real-1.png"
            alt="Couple laughing together over coffee"
            loading="lazy"
          />

          <h4>Aura is Coming Soon</h4>
          <h3>
            <em>Swipe with curiosity. Connect with intention.</em><br />
            Where compatibility meets the cosmos.
          </h3>
          <p>
            Be among the first to experience a new way to connect. Unbound by endless swiping, we're bringing astrology and intentional connection together.
          </p>

          <form className="waitlist-inline-form" onSubmit={handleSubmit}>
            <input
              type="email"
              required
              placeholder="Your email address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            <button type="submit">
              {joined ? 'You’re on the list ✨' : 'Join'}
            </button>
          </form>

          <div style={{ marginTop: 60, paddingTop: 60, borderTop: '1px solid rgba(225,113,86,0.3)' }}>
            <h4>Collaborate</h4>
            <h3 style={{ marginTop: 10 }}>
              Let's build <em>something together.</em>
            </h3>
            <p>
              Aura is being built with people, not just for people. Whether you're interested in collaborating, partnering with us, working with our team, or simply have an idea that could make Aura better — we'd love to hear from you.
            </p>
            <a
              href={MAIL_URL}
              target="_blank"
              rel="noreferrer"
              className="btn-outline"
            >
              Join Us — Let's Build Together →
            </a>
            <p style={{ marginTop: 24, fontSize: 16 }}>
              Or write to us at{' '}
              <a href="mailto:hello@auradating.co.in" style={{ color: 'var(--color-terracotta)', fontWeight: 400 }}>
                hello@auradating.co.in
              </a>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
