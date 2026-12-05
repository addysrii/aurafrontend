import React, { useEffect, useRef } from 'react';
import { Heart, Sparkles, Users } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const PERSPECTIVES = [
  {
    icon: <Heart size={18} color="#A47B54" />,
    title: 'Modern Dating',
    text: 'Discover real, like-minded people looking for something intentional.',
  },
  {
    icon: <Sparkles size={18} color="#A47B54" />,
    title: 'Astrology Compatibility',
    text: 'Go beyond surface-level matching with subtle synastry & chart insights.',
  },
  {
    icon: <Users size={18} color="#A47B54" />,
    title: 'Meaningful Relationships',
    text: 'Build authentic conversations and connections that actually last.',
  },
];

export default function IntroducingAuraSection() {
  const sectionRef = useRef(null);
  const frameRef = useRef(null);
  const imgRef = useRef(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      if (frameRef.current) {
        gsap.fromTo(
          frameRef.current,
          { clipPath: 'inset(8% 5% 8% 5% round 26px)' },
          {
            clipPath: 'inset(0% 0% 0% 0% round 26px)',
            ease: 'none',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 85%',
              end: 'top 25%',
              scrub: true,
            },
          }
        );
      }

      if (imgRef.current) {
        gsap.fromTo(
          imgRef.current,
          { yPercent: -8 },
          {
            yPercent: 6,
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

      gsap.from('.ar-intro-animate', {
        y: 26,
        opacity: 0,
        duration: 0.85,
        stagger: 0.11,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 74%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section className="ar-intro-section" id="introducing" ref={sectionRef}>
      <div className="ar-container">
        <div className="ar-intro-grid">
          {/* Left: Editorial Headline & 3 Rounded Icon Features */}
          <div>
            <div className="ar-eyebrow ar-intro-animate">
              <span>Introducing Aura</span>
            </div>

            <h2 className="ar-h2 ar-intro-animate">
              Dating, With A <em>Deeper Perspective.</em>
            </h2>

            <p className="ar-lead ar-intro-animate">
              Aura combines modern dating with astrological compatibility, helping you meet people who not only attract you, but truly align with you.
            </p>

            <div className="ar-intro-list">
              {PERSPECTIVES.map((item) => (
                <div className="ar-intro-item ar-intro-animate" key={item.title}>
                  <div className="ar-icon-box">{item.icon}</div>
                  <div>
                    <h3>{item.title}</h3>
                    <p>{item.text}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Warm Portrait Framed by Delicate Faint Zodiac Linework */}
          <div className="ar-intro-visual">
            <svg className="ar-intro-zodiac-halo" viewBox="0 0 320 320" fill="none" aria-hidden="true">
              <circle cx="160" cy="160" r="150" stroke="#A47B54" strokeWidth="1" />
              <circle cx="160" cy="160" r="118" stroke="#A47B54" strokeWidth="0.8" strokeDasharray="4 6" />
              {Array.from({ length: 12 }).map((_, i) => {
                const rad = (i * 30 * Math.PI) / 180;
                const x1 = 160 + 118 * Math.cos(rad);
                const y1 = 160 + 118 * Math.sin(rad);
                const x2 = 160 + 150 * Math.cos(rad);
                const y2 = 160 + 150 * Math.sin(rad);
                return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke="#A47B54" strokeWidth="0.7" />;
              })}
            </svg>

            <div className="ar-intro-photo-frame" ref={frameRef}>
              <img
                ref={imgRef}
                src="/aura/real-4.webp"
                alt="Couple enjoying an intimate evening together"
                className="ar-intro-photo"
                loading="lazy"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
