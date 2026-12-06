import React, { useState, useEffect, useRef } from 'react';
import { Check, ArrowRight } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

// Actual tiers, INR pricing, and benefits from Aura mobile app (PaywallScreen.js & tierLimits.js)
const AURA_TIERS = [
  {
    id: 'Free',
    name: 'Basic',
    subtitle: 'Standard cosmic discovery',
    badge: null,
    prices: { monthly: 0, quarterly: 0, biannual: 0 },
    highlights: [
      '10 Right swipes per day',
      '1 Super Aura per week',
      '5 free questions from Miss Hearts',
      'See first 5 admirers who liked you',
      'Basic astro sun & moon sync',
      'Instant chat with mutual matches',
      'Photo & profile verification',
    ],
  },
  {
    id: 'Premium',
    name: 'Premium',
    subtitle: 'Unlimited swipes & 10 admirers revealed',
    badge: 'MOST POPULAR',
    featured: true,
    prices: { monthly: 699, quarterly: 1799, biannual: 3499 },
    highlights: [
      'Unlimited right swipes every day',
      'Unlimited questions with Miss Hearts',
      '5 Super Auras per week with notes',
      '5 Rewinds per day to revisit passes',
      'See first 10 admirers who liked you',
      'Unlock 36 Guna Ashtakoot matching score',
      'Full synastry & planetary charts',
    ],
  },
  {
    id: 'Elite',
    name: 'Elite',
    subtitle: 'Priority matching & 15 admirers revealed',
    badge: 'FLAGSHIP',
    prices: { monthly: 1499, quarterly: 3999, biannual: 6999 },
    highlights: [
      'Everything in Premium',
      '10 Super Auras per week',
      '10 Daily rewinds',
      'See first 15 admirers who liked you',
      'Priority delivery in discovery stack',
      'Deep astrological compatibility analysis',
    ],
  },
  {
    id: 'Platinum',
    name: 'Platinum',
    subtitle: '20 admirers revealed & weekly profile boosts',
    badge: 'INVITE ONLY',
    prices: { monthly: 4999, quarterly: 12999, biannual: 19999 },
    highlights: [
      'Everything in Elite',
      '20 Super Auras per week',
      'Unlimited rewinds',
      'See first 20 admirers who liked you',
      '1 Free Weekly Profile Boost (10x reach)',
      'Platinum verified distinction badge',
    ],
  },
];

const DURATIONS = [
  { key: 'monthly', label: '1 Month', suffix: '/ month' },
  { key: 'quarterly', label: '3 Months · Save 15%', suffix: '/ 3 months' },
  { key: 'biannual', label: '6 Months · Best Value', suffix: '/ 6 months' },
];

export default function AuraPremiumSection({ onSelectPlan }) {
  const [duration, setDuration] = useState('monthly');
  const sectionRef = useRef(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from('.ar-price-card', {
        y: 34,
        opacity: 0,
        duration: 0.8,
        stagger: 0.1,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: '.ar-pricing-grid',
          start: 'top 78%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const currentDur = DURATIONS.find((d) => d.key === duration) || DURATIONS[0];

  return (
    <section className="ar-premium-section" id="premium" ref={sectionRef}>
      <div className="ar-container">
        <div style={{ textAlign: 'center', maxWidth: '720px', margin: '0 auto' }}>
          <div className="ar-eyebrow">
            <span>Aura Membership</span>
          </div>
          <h2 className="ar-h2">
            Elevate how you <em>connect.</em>
          </h2>
          <p className="ar-lead">
            Start free or unlock full 36-Guna compatibility, unlimited Miss Hearts guidance, and priority discovery inside the Aura app.
          </p>

          <div className="ar-billing-toggle" role="group" aria-label="Billing duration">
            {DURATIONS.map((opt) => (
              <button
                key={opt.key}
                type="button"
                className={`ar-billing-btn ${duration === opt.key ? 'is-active' : ''}`}
                onClick={() => setDuration(opt.key)}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        <div className="ar-pricing-grid">
          {AURA_TIERS.map((tier) => {
            const rawPrice = tier.prices[duration];
            const formatted = rawPrice === 0 ? '0' : rawPrice.toLocaleString('en-IN');

            return (
              <article
                key={tier.id}
                className={`ar-price-card ${tier.featured ? 'is-featured' : ''}`}
              >
                {tier.badge ? (
                  <span className="ar-tier-badge">{tier.badge}</span>
                ) : (
                  <span className="ar-tier-badge" style={{ opacity: 0.65 }}>INCLUDED</span>
                )}

                <h3 style={{ fontFamily: 'var(--ar-font-serif)', fontSize: '1.6rem', fontWeight: 500, color: 'var(--ar-ivory)', margin: '0 0 6px' }}>
                  {tier.name}
                </h3>
                <p style={{ fontSize: '0.84rem', color: 'var(--ar-ivory-muted)', margin: 0, minHeight: '38px' }}>
                  {tier.subtitle}
                </p>

                <div className="ar-price-amount">
                  ₹{formatted}{' '}
                  <span>{rawPrice === 0 ? 'forever free' : currentDur.suffix}</span>
                </div>

                <ul className="ar-price-list">
                  {tier.highlights.map((feat) => (
                    <li key={feat}>
                      <Check size={15} color="#A47B54" style={{ flexShrink: 0, marginTop: '2px' }} />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>

                <button
                  type="button"
                  className={`ar-btn ${tier.featured ? 'ar-btn-primary' : 'ar-btn-ghost'}`}
                  style={{ width: '100%' }}
                  onClick={() => onSelectPlan(tier.name)}
                >
                  <span>{rawPrice === 0 ? 'Start Free in App' : `Get ${tier.name} in App`}</span>
                  <ArrowRight size={15} />
                </button>
              </article>
            );
          })}
        </div>

        <p style={{ textAlign: 'center', fontSize: '0.8rem', color: 'var(--ar-ivory-dim)', marginTop: '28px' }}>
          Subscriptions are managed inside the Aura mobile app on Android (Google Play) and iOS. Optional single-use passes start at ₹49.
        </p>
      </div>
    </section>
  );
}
