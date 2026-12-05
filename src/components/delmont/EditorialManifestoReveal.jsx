import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const MANIFESTO_WORDS =
  'THERE IS A QUIET GRAVITY BETWEEN TWO PEOPLE WHO TRULY ALIGN. NOT BUILT ON ENDLESS SWIPES OR EMPTY SMALL TALK — BUT ON REAL CHEMISTRY, SHARED ENERGY, AND THE STARS THAT BROUGHT YOU INTO THE SAME ORBIT.'.split(' ');

/**
 * Scroll-scrubbed word-by-word illumination manifesto (Carnilove-inspired)
 * with a crisp parallax-drifting editorial photo gliding underneath.
 */
export default function EditorialManifestoReveal() {
  const sectionRef = useRef(null);
  const wordsRef = useRef([]);
  const photoRef = useRef(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!sectionRef.current) return;

    if (prefersReducedMotion) {
      wordsRef.current.forEach((el) => {
        if (el) el.style.opacity = '1';
      });
      return;
    }

    const ctx = gsap.context(() => {
      // Scrubbed word-by-word illumination as you scroll through the manifesto
      gsap.fromTo(
        wordsRef.current.filter(Boolean),
        { opacity: 0.15 },
        {
          opacity: 1,
          stagger: 0.08,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 68%',
            end: 'bottom 58%',
            scrub: 0.5,
          },
        }
      );

      // Rising parallax editorial photo gliding smoothly from below
      if (photoRef.current) {
        gsap.fromTo(
          photoRef.current,
          { y: 110, rotate: -4, scale: 0.94 },
          {
            y: -70,
            rotate: 2.5,
            scale: 1.03,
            ease: 'none',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 35%',
              end: 'bottom top',
              scrub: 0.8,
            },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section className="aura-manifesto-reveal" ref={sectionRef} aria-label="Aura Philosophy">
      <div className="delmont-container">
        <div className="aura-manifesto-reveal-inner">
          <div className="aura-manifesto-kicker">THE AURA PHILOSOPHY</div>

          <p className="aura-manifesto-words">
            {MANIFESTO_WORDS.map((word, idx) => (
              <span
                key={`${word}-${idx}`}
                ref={(el) => {
                  wordsRef.current[idx] = el;
                }}
                className="aura-manifesto-word"
              >
                {word}{' '}
              </span>
            ))}
          </p>

          <div className="aura-manifesto-float-photo" ref={photoRef}>
            <img
              src="/aura/why-choose-couple.jpg"
              alt="Couple sharing a warm, genuine moment"
              loading="lazy"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
