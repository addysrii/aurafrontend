import React, { useEffect, useRef } from 'react';
import { Sparkles, Shield, HeartHandshake, ArrowRight, Quote } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function DelmontAbout({ onJoinClick }) {
  const sectionRef = useRef(null);
  const imageRef = useRef(null);
  const col1Ref = useRef(null);
  const col3Ref = useRef(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      // Portrait parallax: photo drifts inside its frame as you scroll
      if (imageRef.current) {
        gsap.fromTo(
          imageRef.current,
          { yPercent: -9, scale: 1.2 },
          {
            yPercent: 9,
            scale: 1.2,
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

      // Column 1 and 3 subtle fade-in
      if (col1Ref.current && col3Ref.current) {
        gsap.from([col1Ref.current, col3Ref.current], {
          y: 40,
          opacity: 0,
          duration: 0.9,
          stagger: 0.2,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 75%',
          },
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section className="delmont-manifesto-section" id="about" ref={sectionRef}>
      <div className="delmont-container">
        {/* Section Masthead */}
        <div className="delmont-manifesto-masthead">
          <div className="delmont-hero-pill" style={{ marginBottom: '18px' }}>
            <span className="delmont-hero-pill-dot" />
            <span>Why Aura</span>
          </div>

          <h2 className="delmont-manifesto-title">
            Dating, but with a <em>deeper connection</em>.
          </h2>

          <p className="delmont-manifesto-lead">
            Modern dating can feel overwhelming. Endless profiles, endless swipes, and very little clarity. Aura takes a different approach.
          </p>
        </div>

        {/* Asymmetrical 3-Column Magazine Spread */}
        <div className="delmont-manifesto-spread">
          {/* Column 1: Editorial Critique & Quote */}
          <div className="delmont-manifesto-col is-critique" ref={col1Ref}>
            <div className="delmont-manifesto-label">01 / A Different Approach</div>
            <h3 className="delmont-manifesto-subtitle">
              Beyond the Surface
            </h3>
            
            <p className="delmont-manifesto-text">
              By bringing astrology into the dating experience, Aura helps you understand potential compatibility on a deeper level. Discover how your personalities, energies, and astrological traits may complement each other before taking the next step.
            </p>

            <div className="delmont-manifesto-pullquote">
              <Quote size={20} className="delmont-quote-icon" />
              <p>
                “Meet someone. Explore your connection. Let the stars add a little guidance.”
              </p>
            </div>

            <p className="delmont-manifesto-text" style={{ marginTop: '16px' }}>
              Finding a match takes seconds. Finding someone who shares your rhythm, values, and energy is what makes it lasting.
            </p>
          </div>

          {/* Column 2: Architectural Portrait Anchor */}
          <div className="delmont-manifesto-col is-visual">
            <div className="delmont-manifesto-portrait-frame">
              <img 
                ref={imageRef}
                src="/aura/real-1.webp" 
                alt="Couple laughing together over coffee on a first date" 
                loading="lazy"
                className="delmont-manifesto-img"
              />
              <div className="delmont-manifesto-portrait-overlay" />
              
              <div className="delmont-manifesto-portrait-caption">
                <span className="delmont-hero-pill-dot" />
                <span>✨ More than a match · Not just a coincidence</span>
              </div>
            </div>
          </div>

          {/* Column 3: The 3 Guiding Pillars */}
          <div className="delmont-manifesto-col is-pillars" ref={col3Ref}>
            <div className="delmont-manifesto-label">02 / What We Explore</div>
            <h3 className="delmont-manifesto-subtitle">
              How Aura Restores Depth
            </h3>

            <div className="delmont-manifesto-cards-stack">
              {/* Pillar 1 */}
              <div className="delmont-manifesto-pillar-card">
                <div className="delmont-pillar-icon-wrap">
                  <Sparkles size={18} style={{ color: 'var(--delmont-gold)' }} />
                </div>
                <div>
                  <h4 className="delmont-pillar-heading">Astrological Insights</h4>
                  <p className="delmont-pillar-desc">
                    Understand potential compatibility on a deeper level through astrological compatibility, elemental energies, and communication traits.
                  </p>
                </div>
              </div>

              {/* Pillar 2 */}
              <div className="delmont-manifesto-pillar-card">
                <div className="delmont-pillar-icon-wrap">
                  <HeartHandshake size={18} style={{ color: 'var(--delmont-gold)' }} />
                </div>
                <div>
                  <h4 className="delmont-pillar-heading">Dating With Intention</h4>
                  <p className="delmont-pillar-desc">
                    Quality over quantity. Aura is designed for unhurried conversations and natural chemistry, free from endless swipe fatigue.
                  </p>
                </div>
              </div>

              {/* Pillar 3 */}
              <div className="delmont-manifesto-pillar-card">
                <div className="delmont-pillar-icon-wrap">
                  <Shield size={18} style={{ color: 'var(--delmont-gold)' }} />
                </div>
                <div>
                  <h4 className="delmont-pillar-heading">Real Connections</h4>
                  <p className="delmont-pillar-desc">
                    Beyond static bios. Discover people based on shared curiosities, temperaments, and genuine day-to-day compatibility.
                  </p>
                </div>
              </div>
            </div>

            <div style={{ marginTop: '28px' }}>
              <button
                type="button"
                className="delmont-btn delmont-btn-primary"
                onClick={onJoinClick}
                style={{ width: '100%', justifyContent: 'center' }}
              >
                <span>Join the Waitlist</span>
                <ArrowRight size={16} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
