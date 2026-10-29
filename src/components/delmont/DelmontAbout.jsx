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
      // Image reveal on scroll
      if (imageRef.current) {
        gsap.fromTo(
          imageRef.current,
          { scale: 1.12, opacity: 0.8 },
          {
            scale: 1,
            opacity: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 80%',
              end: 'bottom 20%',
              scrub: 1,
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
            <span>The Philosophy · Why Aura</span>
          </div>

          <h2 className="delmont-manifesto-title">
            Most dating apps treat you like a playing card. <br />
            <em>Aura treats you like an entire universe.</em>
          </h2>

          <p className="delmont-manifesto-lead">
            Dating apps weren’t built to help you find love—they were built to keep you swiping. 
            Aura brings back patience, emotional honesty, and a real chance to know someone before you decide.
          </p>
        </div>

        {/* Asymmetrical 3-Column Magazine Spread */}
        <div className="delmont-manifesto-spread">
          {/* Column 1: Editorial Critique & Quote */}
          <div className="delmont-manifesto-col is-critique" ref={col1Ref}>
            <div className="delmont-manifesto-label">01 / The Cultural Shift</div>
            <h3 className="delmont-manifesto-subtitle">
              Beyond the Endless Swipe
            </h3>
            
            <p className="delmont-manifesto-text">
              When every person is reduced to three photos and an algorithm engineered to keep you hooked, 
              romance becomes exhausting. Ghosting, superficial small talk, and decision paralysis 
              have replaced real connection.
            </p>

            <div className="delmont-manifesto-pullquote">
              <Quote size={20} className="delmont-quote-icon" />
              <p>
                “Chemistry isn’t a game of endless probability. It’s an alignment of pace, values, 
                and emotional readiness.”
              </p>
            </div>

            <p className="delmont-manifesto-text" style={{ marginTop: '16px' }}>
              Aura introduces intentional pacing. Instead of thousands of fleeting profiles, 
              we give you curated daily arrivals rooted in real astrological compatibility.
            </p>
          </div>

          {/* Column 2: Architectural Portrait Anchor */}
          <div className="delmont-manifesto-col is-visual">
            <div className="delmont-manifesto-portrait-frame">
              <img 
                ref={imageRef}
                src="/aura/real-1.webp" 
                alt="Two people sharing an intimate, authentic moment over coffee" 
                loading="lazy"
                className="delmont-manifesto-img"
              />
              <div className="delmont-manifesto-portrait-overlay" />
              
              <div className="delmont-manifesto-portrait-caption">
                <span className="delmont-hero-pill-dot" />
                <span>Real Presence · Zero Distractions</span>
              </div>
            </div>
          </div>

          {/* Column 3: The 3 Guiding Pillars */}
          <div className="delmont-manifesto-col is-pillars" ref={col3Ref}>
            <div className="delmont-manifesto-label">02 / The Core Tenets</div>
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
                  <h4 className="delmont-pillar-heading">Deeper Astrological Harmony</h4>
                  <p className="delmont-pillar-desc">
                    Sun signs are fun, but real chemistry lives deeper. We look at your Moon placements 
                    and communication rhythms to reveal emotional comfort, warmth, and conversation ease.
                  </p>
                </div>
              </div>

              {/* Pillar 2 */}
              <div className="delmont-manifesto-pillar-card">
                <div className="delmont-pillar-icon-wrap">
                  <HeartHandshake size={18} style={{ color: 'var(--delmont-gold)' }} />
                </div>
                <div>
                  <h4 className="delmont-pillar-heading">A Thoughtful Circle, Not an Infinite Feed</h4>
                  <p className="delmont-pillar-desc">
                    No infinite stacks keeping you scrolling late at night. Each morning delivers a small, 
                    carefully chosen group of people meant to be explored with genuine attention.
                  </p>
                </div>
              </div>

              {/* Pillar 3 */}
              <div className="delmont-manifesto-pillar-card">
                <div className="delmont-pillar-icon-wrap">
                  <Shield size={18} style={{ color: 'var(--delmont-gold)' }} />
                </div>
                <div>
                  <h4 className="delmont-pillar-heading">Real People, Verified</h4>
                  <p className="delmont-pillar-desc">
                    Every member is selfie-verified with candid, authentic photos. No bots, no fake profiles, 
                    no catfishes—just intentional people ready for honest connection.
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
                <span>Find Someone Real</span>
                <ArrowRight size={16} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
