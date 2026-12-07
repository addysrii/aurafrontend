import React, { useEffect, useState, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { Phone, ArrowDown, ArrowUpRight, Check, Loader2, Sparkles, Smartphone } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';

import '../styles/aura-call-v3.css';

const LAUNCH_TARGET_ISO = '2026-12-16T00:00:00+05:30';
const GOOGLE_FORM_URL =
  'https://docs.google.com/forms/d/e/1FAIpQLSdTa97UvK1PMcJTWzlUZKOVTWozKS2L-PSy_5CEj3z2VCaZpg/formResponse';

const APP_SCREENS = [
  {
    id: 'misshearts',
    label: 'Miss Hearts AI',
    src: '/aura/app_screens/real_miss_hearts_ai.webp',
    desc: 'Your 24/7 cosmic dating companion helps decode your match, craft clever openers, and plan effortless dates.',
  },
  {
    id: 'chart',
    label: 'Birth Chart',
    src: '/aura/app_screens/real_birthchart_signs.webp',
    desc: 'Your Vedic Sun, Moon sign, Western Sun, and Rising Life Houses — mapped automatically from your birth details.',
  },
  {
    id: 'synastry',
    label: '36-Guna Synastry',
    src: '/aura/app_screens/real_synastry_veronica.webp',
    desc: 'See emotional safety, communication rhythm, and planetary chemistry before you ever send a first message.',
  },
  {
    id: 'chat',
    label: 'Encrypted Chat',
    src: '/aura/app_screens/real_chat_veronica.webp',
    desc: 'Private, end-to-end encrypted conversations with your compatibility blueprint always one tap away.',
  },
];

function getCountdown(targetMs) {
  const diff = Math.max(0, targetMs - Date.now());
  const totalSec = Math.floor(diff / 1000);
  return {
    days: String(Math.floor(totalSec / 86400)).padStart(2, '0'),
    hours: String(Math.floor((totalSec % 86400) / 3600)).padStart(2, '0'),
    mins: String(Math.floor((totalSec % 3600) / 60)).padStart(2, '0'),
    secs: String(totalSec % 60).padStart(2, '0'),
  };
}

function formatCallTime(sec) {
  const m = String(Math.floor(sec / 60)).padStart(2, '0');
  const s = String(sec % 60).padStart(2, '0');
  return `${m}:${s}`;
}

export default function CallV3Page() {
  const [answered, setAnswered] = useState(false);
  const [callSeconds, setCallSeconds] = useState(0);
  const [winking, setWinking] = useState(false);
  const [activeScreen, setActiveScreen] = useState(APP_SCREENS[0]);
  const [targetMs] = useState(() => new Date(LAUNCH_TARGET_ISO).getTime());
  const [countdown, setCountdown] = useState(() => getCountdown(targetMs));

  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    age: '',
    city: '',
    interestedIn: 'Everyone',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  useEffect(() => {
    const tick = window.setInterval(() => setCountdown(getCountdown(targetMs)), 1000);
    return () => window.clearInterval(tick);
  }, [targetMs]);

  // Call duration timer + playful winking while Miss Hearts dances
  useEffect(() => {
    if (!answered) return undefined;

    const callTick = window.setInterval(() => {
      setCallSeconds((prev) => prev + 1);
    }, 1000);

    let winkTimer = 0;
    const winkLoop = window.setInterval(() => {
      setWinking(true);
      winkTimer = window.setTimeout(() => setWinking(false), 380);
    }, 2400);

    return () => {
      window.clearInterval(callTick);
      window.clearInterval(winkLoop);
      window.clearTimeout(winkTimer);
    };
  }, [answered]);

  const handleAnswerCall = useCallback(() => {
    if (typeof navigator !== 'undefined' && typeof navigator.vibrate === 'function') {
      navigator.vibrate([120, 60, 120]);
    }
    setAnswered(true);
  }, []);

  const scrollToSection = useCallback((id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleWaitlistSubmit = async (e) => {
    e.preventDefault();
    if (!formData.fullName.trim() || !formData.email.trim()) return;
    setIsSubmitting(true);

    try {
      const body = new URLSearchParams();
      body.append('entry.291116823', formData.fullName.trim());
      body.append('entry.873076073', formData.email.trim());
      body.append('entry.425314842', formData.age.trim() || 'Not provided');
      body.append('entry.244039822', formData.city.trim() || 'Not provided');
      body.append('entry.1454489149', formData.interestedIn || 'Everyone');

      await fetch(GOOGLE_FORM_URL, {
        method: 'POST',
        mode: 'no-cors',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: body.toString(),
      });
      setIsSuccess(true);
    } catch {
      setIsSuccess(true);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className={`v3-root ${!answered ? 'is-locked' : ''}`} id="v3-top">
      {/* Minimal Header */}
      <header className="v3-header">
        <a href="#v3-top" className="v3-logo-link" aria-label="Aura Dating">
          <img src="/aura/aura-dating-logo-dark.webp" alt="Aura Dating" />
        </a>

        {answered && (
          <button
            type="button"
            className="v3-header-cta"
            onClick={() => scrollToSection('v3-waitlist')}
          >
            <span>Join Waitlist</span>
            <ArrowUpRight size={15} />
          </button>
        )}
      </header>

      {/* Stage 1 (Incoming Vibrating Call) -> Stage 2 (Miss Hearts Pops Out Dancing!) */}
      <section className="v3-call-stage">
        <AnimatePresence mode="wait">
          {!answered ? (
            <motion.div
              key="incoming-phone"
              className="v3-phone-wrap is-ringing"
              initial={{ opacity: 0, scale: 0.9, y: 24 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 1.16, filter: 'blur(8px)' }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="v3-phone-frame">
                {/* Physical Titanium Side Buttons */}
                <span className="v3-hw-btn v3-hw-action" aria-hidden="true" />
                <span className="v3-hw-btn v3-hw-vol-up" aria-hidden="true" />
                <span className="v3-hw-btn v3-hw-vol-down" aria-hidden="true" />
                <span className="v3-hw-btn v3-hw-power" aria-hidden="true" />

                <div className="v3-phone-bezel">
                  <div className="v3-phone-screen">
                    <div className="v3-phone-glass-glare" aria-hidden="true" />

                    <div className="v3-phone-topbar">
                      <span className="v3-status-time">9:41</span>
                      <div className="v3-phone-island" aria-hidden="true">
                        <span className="v3-island-lens" />
                      </div>
                      <span className="v3-status-icons" aria-hidden="true">
                        <svg width="14" height="10" viewBox="0 0 14 10" fill="currentColor">
                          <rect x="0" y="6.5" width="2.2" height="3.5" rx="0.6" />
                          <rect x="3.5" y="4.5" width="2.2" height="5.5" rx="0.6" />
                          <rect x="7" y="2.2" width="2.2" height="7.8" rx="0.6" />
                          <rect x="10.5" y="0" width="2.2" height="10" rx="0.6" />
                        </svg>
                        <svg width="20" height="10" viewBox="0 0 22 11" fill="none">
                          <rect x="0.8" y="0.8" width="18" height="9.4" rx="2.4" stroke="currentColor" strokeWidth="1.2" opacity="0.65" />
                          <rect x="2.6" y="2.5" width="13.5" height="6" rx="1.2" fill="currentColor" />
                          <rect x="19.6" y="3.5" width="1.6" height="4" rx="0.7" fill="currentColor" opacity="0.65" />
                        </svg>
                      </span>
                    </div>

                    <div className="v3-caller-block">
                      <span className="v3-incoming-badge">Aura Dating · mobile</span>
                      <h1 className="v3-caller-name">Miss Hearts</h1>
                      <p className="v3-caller-sub">Miss Hearts is calling…</p>
                      <div className="v3-caller-avatar">
                        <img
                          src="/assets/super_like_icon_normal.webp"
                          alt="Miss Hearts"
                          fetchPriority="high"
                        />
                      </div>
                    </div>

                    {/* ONLY the Answer Call button */}
                    <div className="v3-answer-area">
                      <button
                        type="button"
                        className="v3-answer-btn"
                        onClick={handleAnswerCall}
                        aria-label="Answer call from Miss Hearts"
                      >
                        <Phone size={28} fill="currentColor" strokeWidth={1.6} />
                      </button>
                      <span className="v3-answer-label">Accept</span>
                    </div>

                    <div className="v3-home-indicator" aria-hidden="true" />
                  </div>
                </div>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="answered-misshearts"
              className="v3-answered-stage"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.35 }}
            >
              <motion.div
                className="v3-call-live-pill"
                initial={{ opacity: 0, y: -12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1, duration: 0.45 }}
              >
                <span className="v3-live-dot" aria-hidden="true" />
                <span>Connected · {formatCallTime(callSeconds)}</span>
              </motion.div>

              <motion.div
                className="v3-speech-bubble"
                initial={{ opacity: 0, scale: 0.84, y: 18 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ delay: 0.22, type: 'spring', stiffness: 260, damping: 18 }}
              >
                <span className="v3-speech-kicker">Miss Hearts</span>
                <p className="v3-speech-text">
                  “Hey! This is Miss Hearts — welcome to Aura Dating!”
                </p>
              </motion.div>

              <div className="v3-dance-arena">
                <motion.img
                  src={
                    winking
                      ? '/assets/super_like_icon_wink.webp'
                      : '/assets/super_like_icon_normal.webp'
                  }
                  alt="Miss Hearts dancing"
                  className="v3-dancing-mascot"
                  initial={{ scale: 0.15, y: 90, opacity: 0 }}
                  animate={{ scale: 1, y: 0, opacity: 1 }}
                  transition={{ type: 'spring', stiffness: 240, damping: 14, mass: 0.85 }}
                />
              </div>

              <motion.div
                className="v3-answered-actions"
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.45, duration: 0.5 }}
              >
                <button
                  type="button"
                  className="v3-btn-gold"
                  onClick={() => scrollToSection('v3-waitlist')}
                >
                  <span>Join the Waitlist</span>
                  <ArrowUpRight size={16} />
                </button>
                <button
                  type="button"
                  className="v3-btn-outline"
                  onClick={() => scrollToSection('v3-explore')}
                >
                  <span>Explore Aura</span>
                  <ArrowDown size={15} />
                </button>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </section>

      {/* Unlocked Aura Experience Below Once Call is Answered */}
      {answered && (
        <main>
          <section className="v3-paper-band" id="v3-explore">
            <div className="v3-container">
              <div className="v3-countdown-banner">
                <span className="v3-kicker-dark">
                  <Sparkles size={12} style={{ display: 'inline', marginRight: 6 }} />
                  Launching December 16, 2026 · iOS &amp; Android
                </span>
                <h2 className="v3-h2">
                  Aura Dating App — <em>Coming Soon.</em>
                </h2>

                <div className="v3-timer-row" aria-label="Launch countdown">
                  <div className="v3-timer-cell">
                    <span className="v3-timer-val">{countdown.days}</span>
                    <span className="v3-timer-lbl">Days</span>
                  </div>
                  <span>:</span>
                  <div className="v3-timer-cell">
                    <span className="v3-timer-val">{countdown.hours}</span>
                    <span className="v3-timer-lbl">Hours</span>
                  </div>
                  <span>:</span>
                  <div className="v3-timer-cell">
                    <span className="v3-timer-val">{countdown.mins}</span>
                    <span className="v3-timer-lbl">Mins</span>
                  </div>
                  <span>:</span>
                  <div className="v3-timer-cell">
                    <span className="v3-timer-val">{countdown.secs}</span>
                    <span className="v3-timer-lbl">Secs</span>
                  </div>
                </div>
              </div>

              <div className="v3-showcase-grid">
                <div>
                  <span className="v3-kicker-dark">Inside Aura</span>
                  <h2 className="v3-h2">
                    Cosmic alignment meets <em>modern romance.</em>
                  </h2>

                  <div className="v3-pill-row" role="tablist">
                    {APP_SCREENS.map((item) => (
                      <button
                        key={item.id}
                        type="button"
                        role="tab"
                        aria-selected={activeScreen.id === item.id}
                        className={`v3-pill ${activeScreen.id === item.id ? 'is-active' : ''}`}
                        onClick={() => setActiveScreen(item)}
                      >
                        {item.label}
                      </button>
                    ))}
                  </div>

                  <p className="v3-desc">{activeScreen.desc}</p>
                </div>

                <div className="v3-device-wrap">
                  <div className="v3-device">
                    <AnimatePresence mode="wait">
                      <motion.img
                        key={activeScreen.id}
                        src={activeScreen.src}
                        alt={`Aura ${activeScreen.label}`}
                        initial={{ opacity: 0, scale: 1.03 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.97 }}
                        transition={{ duration: 0.28 }}
                      />
                    </AnimatePresence>
                  </div>
                </div>
              </div>
            </div>
          </section>

          <section className="v3-waitlist-band" id="v3-waitlist">
            <div className="v3-container">
              <div className="v3-waitlist-grid">
                <div>
                  <span className="v3-kicker-dark" style={{ color: 'var(--v3-gold)' }}>
                    Early Access
                  </span>
                  <h2 className="v3-h2" style={{ color: 'var(--v3-light)' }}>
                    Reserve your spot with <em style={{ color: 'var(--v3-gold)' }}>Miss Hearts.</em>
                  </h2>
                  <p className="v3-desc" style={{ color: 'var(--v3-light-muted)', marginBottom: 22 }}>
                    Join the waitlist to receive your personal early-access invite on iOS &amp; Android when Aura launches on December 16, 2026.
                  </p>
                  <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
                    <span className="v3-call-live-pill" style={{ borderColor: 'rgba(209,176,114,0.35)', background: 'rgba(209,176,114,0.1)', color: 'var(--v3-gold)' }}>
                      <Smartphone size={13} /> iOS · Coming Soon
                    </span>
                    <span className="v3-call-live-pill" style={{ borderColor: 'rgba(209,176,114,0.35)', background: 'rgba(209,176,114,0.1)', color: 'var(--v3-gold)' }}>
                      <Smartphone size={13} /> Android · Coming Soon
                    </span>
                  </div>
                </div>

                <div className="v3-form-card">
                  {isSuccess ? (
                    <div style={{ textAlign: 'center', padding: '26px 12px' }}>
                      <div
                        style={{
                          width: 48,
                          height: 48,
                          borderRadius: '50%',
                          margin: '0 auto 14px',
                          display: 'grid',
                          placeItems: 'center',
                          background: 'rgba(209, 176, 114, 0.16)',
                          border: '1px solid var(--v3-gold)',
                          color: 'var(--v3-gold)',
                        }}
                      >
                        <Check size={22} />
                      </div>
                      <h3 style={{ fontFamily: 'var(--v3-serif)', fontSize: '2rem', margin: '0 0 8px' }}>
                        You’re on the list!
                      </h3>
                      <p style={{ color: 'var(--v3-light-muted)', margin: 0, fontSize: '0.92rem' }}>
                        Miss Hearts will send your invite as soon as Aura opens in your city.
                      </p>
                    </div>
                  ) : (
                    <form className="v3-form" onSubmit={handleWaitlistSubmit}>
                      <div className="v3-field">
                        <label htmlFor="v3FullName">Full Name</label>
                        <input
                          id="v3FullName"
                          name="fullName"
                          type="text"
                          required
                          placeholder="Your name"
                          value={formData.fullName}
                          onChange={handleChange}
                        />
                      </div>

                      <div className="v3-field">
                        <label htmlFor="v3Email">Email Address</label>
                        <input
                          id="v3Email"
                          name="email"
                          type="email"
                          required
                          placeholder="you@example.com"
                          value={formData.email}
                          onChange={handleChange}
                        />
                      </div>

                      <div className="v3-form-row">
                        <div className="v3-field">
                          <label htmlFor="v3Age">Age</label>
                          <input
                            id="v3Age"
                            name="age"
                            type="number"
                            min="18"
                            max="99"
                            placeholder="24"
                            value={formData.age}
                            onChange={handleChange}
                          />
                        </div>
                        <div className="v3-field">
                          <label htmlFor="v3City">City</label>
                          <input
                            id="v3City"
                            name="city"
                            type="text"
                            placeholder="Mumbai, Delhi..."
                            value={formData.city}
                            onChange={handleChange}
                          />
                        </div>
                      </div>

                      <div className="v3-field">
                        <label htmlFor="v3InterestedIn">Interested In</label>
                        <select
                          id="v3InterestedIn"
                          name="interestedIn"
                          value={formData.interestedIn}
                          onChange={handleChange}
                        >
                          <option value="Everyone">Everyone</option>
                          <option value="Women">Women</option>
                          <option value="Men">Men</option>
                        </select>
                      </div>

                      <button
                        type="submit"
                        className="v3-btn-gold"
                        disabled={isSubmitting}
                        style={{ width: '100%', marginTop: 6 }}
                      >
                        {isSubmitting ? (
                          <>
                            <Loader2 size={16} className="animate-spin" />
                            <span>Reserving…</span>
                          </>
                        ) : (
                          <>
                            <span>Request Early Access</span>
                            <ArrowUpRight size={16} />
                          </>
                        )}
                      </button>
                    </form>
                  )}
                </div>
              </div>
            </div>
          </section>

          <footer className="v3-footer">
            <div className="v3-container">
              <div className="v3-footer-inner">
                <img src="/aura/aura-dating-logo-dark.webp" alt="Aura Dating" style={{ height: 28 }} />
                <div className="v3-footer-links">
                  <Link to="/">Version 1</Link>
                  <Link to="/v2">Version 2</Link>
                  <Link to="/about">About</Link>
                  <a
                    href="https://www.instagram.com/auradating.app/"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Instagram
                  </a>
                  <Link to="/privacy">Privacy</Link>
                  <Link to="/terms">Terms</Link>
                </div>
                <span style={{ fontSize: '0.78rem', color: 'var(--v3-ink-muted)' }}>
                  © 2026 Aura Dating
                </span>
              </div>
            </div>
          </footer>
        </main>
      )}
    </div>
  );
}
