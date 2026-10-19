import React from 'react';
import { ArrowRight, Mail } from 'lucide-react';

const MAIL_URL = "https://mail.google.com/mail/?view=cm&fs=1&to=hello%40auradating.co.in&su=Let's%20Build%20Something%20Together%20with%20Aura";

export default function DelmontCommunityJoin() {
  return (
    <section className="delmont-section" id="join" style={{ background: 'var(--delmont-bg)', textAlign: 'center' }}>
      <div className="delmont-container">
        <div style={{ maxWidth: '820px', margin: '0 auto' }}>
          <div className="delmont-hero-pill" style={{ marginBottom: '18px' }}>
            <span className="delmont-hero-pill-dot" />
            <span>Join the Aura Community</span>
          </div>

          <h2 className="delmont-title" style={{ fontSize: 'clamp(2.4rem, 4.5vw, 3.6rem)', marginBottom: '24px' }}>
            Let's build <em>something together</em>.
          </h2>

          <p className="delmont-text" style={{ fontSize: '1.12rem', lineHeight: 1.8, maxWidth: '700px', margin: '0 auto 32px' }}>
            Aura is being built with people, not just for people. Whether you're interested in collaborating, partnering with us, working with our team, creating something meaningful together, or simply have an idea that could make Aura better — we'd love to hear from you.
          </p>

          <p style={{
            fontFamily: 'var(--delmont-font-serif)',
            fontSize: '1.35rem',
            color: 'var(--delmont-cream)',
            fontStyle: 'italic',
            marginBottom: '40px'
          }}>
            Have an idea? Want to collaborate? Let's talk.
          </p>

          <div>
            <a 
              href={MAIL_URL}
              target="_blank" 
              rel="noopener noreferrer" 
              className="delmont-btn delmont-btn-primary"
              style={{ padding: '16px 36px', fontSize: '0.96rem' }}
            >
              Join Us — Let's Build Together →
            </a>
          </div>

          <p style={{ fontSize: '0.92rem', color: 'var(--delmont-cream-dim)', marginTop: '24px' }}>
            Or write to us directly at{' '}
            <a 
              href="mailto:hello@auradating.co.in" 
              style={{ color: 'var(--delmont-gold)', textDecoration: 'underline' }}
            >
              hello@auradating.co.in
            </a>
          </p>
        </div>
      </div>
    </section>
  );
}
