import React, { useState, useEffect, useRef } from 'react';
import { ArrowRight, Check, Loader2, Smartphone } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export const PLAY_STORE_URL = 'https://play.google.com/store/apps/details?id=com.addysrii.astrodatingapp';
const GOOGLE_FORM_URL = 'https://docs.google.com/forms/d/e/1FAIpQLSdTa97UvK1PMcJTWzlUZKOVTWozKS2L-PSy_5CEj3z2VCaZpg/formResponse';

export default function DownloadAuraSection({ selectedPlanHint }) {
  const sectionRef = useRef(null);
  const leftPhoneRef = useRef(null);
  const rightPhoneRef = useRef(null);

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
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      if (leftPhoneRef.current) {
        gsap.fromTo(
          leftPhoneRef.current,
          { y: 24 },
          {
            y: -24,
            ease: 'none',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top bottom',
              end: 'bottom top',
              scrub: true,
            },
          }
        );
      }

      if (rightPhoneRef.current) {
        gsap.fromTo(
          rightPhoneRef.current,
          { y: -24 },
          {
            y: 24,
            ease: 'none',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top bottom',
              end: 'bottom top',
              scrub: true,
            },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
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
    <section className="ar-download-section" id="download" ref={sectionRef}>
      <div className="ar-container">
        <div className="ar-download-grid">
          <div>
            <h2 className="ar-h2">Get Aura.</h2>
            <p className="ar-sub" style={{ marginTop: '12px' }}>
              {selectedPlanHint
                ? `Download Aura on Google Play to activate ${selectedPlanHint} or reserve your city invite below.`
                : 'Download Aura on Android via Google Play, or join our early-access list for upcoming city launches and iOS release notifications.'}
            </p>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px', marginTop: '24px' }}>
              <a
                href={PLAY_STORE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="ar-btn ar-btn-dark"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M3.609 1.814L13.793 12 3.61 22.186c-.35-.23-.61-.63-.61-1.186V3c0-.556.26-.956.609-1.186zm11.3 9.07l2.25-2.25L5.42 2.054l9.489 8.83zm0 2.232l-9.49 8.83 11.74-6.58-2.25-2.25zm1.184-1.184l3.15 1.767c.92.516.92 1.353 0 1.869l-3.15 1.767-2.18-2.18 2.18-3.223z" />
                </svg>
                <span>Google Play</span>
                <ArrowRight size={15} />
              </a>

              <a
                href="#waitlist"
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById('fullName')?.focus();
                }}
                className="ar-btn ar-btn-outline"
              >
                <Smartphone size={15} />
                <span>Early Access / iOS</span>
              </a>
            </div>

            <div className="ar-waitlist-panel" id="waitlist">
              {isSuccess ? (
                <div style={{ textAlign: 'center', padding: '10px 0' }}>
                  <div
                    style={{
                      width: '42px',
                      height: '42px',
                      margin: '0 auto 12px',
                      borderRadius: '50%',
                      background: 'var(--ar-sand)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    <Check size={19} color="#141210" />
                  </div>
                  <h3 style={{ fontFamily: 'var(--ar-font-serif)', fontSize: '1.4rem', fontWeight: 400, margin: '0 0 6px' }}>
                    You’re on the list, {formData.fullName}.
                  </h3>
                  <p style={{ fontSize: '0.88rem', color: 'var(--ar-taupe)', margin: '0 0 14px' }}>
                    We’ll write to <strong>{formData.email}</strong> when your invite opens.
                  </p>
                  <button
                    type="button"
                    className="ar-btn ar-btn-outline"
                    style={{ padding: '8px 16px', fontSize: '0.8rem' }}
                    onClick={() => {
                      setFormData({ fullName: '', email: '', age: '', city: '', interestedIn: 'Everyone' });
                      setIsSuccess(false);
                    }}
                  >
                    Add another
                  </button>
                </div>
              ) : (
                <form onSubmit={handleWaitlistSubmit}>
                  <h3 style={{ fontFamily: 'var(--ar-font-serif)', fontSize: '1.25rem', fontWeight: 400, margin: 0 }}>
                    Early Access
                  </h3>

                  <div className="ar-input-grid">
                    <input
                      id="fullName"
                      name="fullName"
                      type="text"
                      required
                      maxLength={100}
                      placeholder="Full name"
                      aria-label="Full name"
                      className="ar-input"
                      value={formData.fullName}
                      onChange={handleChange}
                    />
                    <input
                      id="email"
                      name="email"
                      type="email"
                      required
                      maxLength={255}
                      placeholder="Email"
                      aria-label="Email address"
                      className="ar-input"
                      value={formData.email}
                      onChange={handleChange}
                    />
                    <input
                      id="age"
                      name="age"
                      type="number"
                      min="18"
                      max="120"
                      placeholder="Age (18+)"
                      aria-label="Age"
                      className="ar-input"
                      value={formData.age}
                      onChange={handleChange}
                    />
                    <input
                      id="city"
                      name="city"
                      type="text"
                      maxLength={120}
                      placeholder="City"
                      aria-label="City"
                      className="ar-input"
                      value={formData.city}
                      onChange={handleChange}
                    />
                  </div>

                  <div className="ar-waitlist-footer-row">
                    <select
                      id="interestedIn"
                      name="interestedIn"
                      aria-label="Interested in"
                      className="ar-select"
                      value={formData.interestedIn}
                      onChange={handleChange}
                    >
                      <option value="Everyone">Everyone</option>
                      <option value="Female">Women</option>
                      <option value="Male">Men</option>
                    </select>

                    <button type="submit" disabled={isSubmitting} className="ar-btn ar-btn-dark">
                      {isSubmitting ? (
                        <>
                          <Loader2 size={15} className="ar-spin" />
                          <span>Sending...</span>
                        </>
                      ) : (
                        <>
                          <span>Join Waitlist</span>
                          <ArrowRight size={15} />
                        </>
                      )}
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>

          <div className="ar-mockup-pair">
            <div className="ar-mockup-shot" ref={leftPhoneRef}>
              <img
                src="/aura/app_screens/create_aura_welcome.webp"
                alt="Aura mobile app welcome screen"
                loading="lazy"
              />
            </div>
            <div className="ar-mockup-shot" ref={rightPhoneRef}>
              <img
                src="/aura/app_screens/real_synastry_veronica.webp"
                alt="Aura compatibility synastry report screen"
                loading="lazy"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
