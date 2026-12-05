import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

/**
 * Bold Full-Width Statement Band with Opposite-Speed Floating Parallax Photos
 * and an animated celestial constellation path (inspired by Carnilove's red statement band).
 */
export default function ParallaxStatementHero({ onJoinClick }) {
  const sectionRef = useRef(null);
  const topPhotoRef = useRef(null);
  const botPhotoRef = useRef(null);
  const pathRef = useRef(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      if (topPhotoRef.current) {
        gsap.fromTo(
          topPhotoRef.current,
          { y: 90, rotate: 4 },
          {
            y: -110,
            rotate: -3,
            ease: 'none',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.7,
            },
          }
        );
      }

      if (botPhotoRef.current) {
        gsap.fromTo(
          botPhotoRef.current,
          { y: 120, rotate: -5 },
          {
            y: -90,
            rotate: 3,
            ease: 'none',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.7,
            },
          }
        );
      }

      if (pathRef.current) {
        const length = pathRef.current.getTotalLength();
        gsap.set(pathRef.current, { strokeDasharray: length, strokeDashoffset: length });
        gsap.to(pathRef.current, {
          strokeDashoffset: 0,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 80%',
            end: 'bottom 20%',
            scrub: 0.8,
          },
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section className="aura-statement-band" ref={sectionRef}>
      {/* Self-drawing celestial trail line */}
      <svg
        className="aura-statement-svg"
        viewBox="0 0 1440 720"
        fill="none"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path
          ref={pathRef}
          d="M-40 120 L190 210 L360 155 L520 340 L760 280 L980 490 L1220 390 L1490 540"
          stroke="rgba(255, 245, 228, 0.28)"
          strokeWidth="1.5"
          strokeDasharray="6 8"
        />
      </svg>

      {/* Parallax Floating Editorial Photo — Top Right */}
      <div className="aura-statement-photo is-top-right" ref={topPhotoRef} aria-hidden="true">
        <img src="/aura/real-3.webp" alt="" loading="lazy" />
      </div>

      {/* Parallax Floating Editorial Photo — Bottom Left */}
      <div className="aura-statement-photo is-bottom-left" ref={botPhotoRef} aria-hidden="true">
        <img src="/aura/cosmic-celebration-footer.jpg" alt="" loading="lazy" />
      </div>

      {/* Centered Bold Statement */}
      <div className="aura-statement-center">
        <div className="aura-statement-tags">
          <span>AURA</span>
          <span>COSMIC SYNASTRY</span>
          <span>EARLY ACCESS</span>
        </div>

        <h2 className="aura-statement-title">
          WHERE THE SWIPING ENDS,
          <br />
          THE <em>REAL</em> BEGINS
        </h2>

        <button
          type="button"
          className="aura-statement-btn"
          onClick={onJoinClick}
        >
          <span>RESERVE YOUR SPOT</span>
          <ArrowRight size={16} />
        </button>
      </div>
    </section>
  );
}
