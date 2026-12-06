import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function ParallaxBackdrop() {
  const rootRef = useRef(null);
  const patternScrollRef = useRef(null);
  const patternMouseRef = useRef(null);
  const glowRef = useRef(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !rootRef.current) return;

    let removeMouse = null;

    const ctx = gsap.context(() => {
      // Smooth full-page scroll parallax on the seamless Aura celestial wallpaper
      if (patternScrollRef.current) {
        gsap.to(patternScrollRef.current, {
          y: -260,
          ease: 'none',
          scrollTrigger: {
            trigger: document.documentElement,
            start: 'top top',
            end: 'bottom bottom',
            scrub: 0.7,
          },
        });
      }

      if (glowRef.current) {
        gsap.to(glowRef.current, {
          y: -120,
          ease: 'none',
          scrollTrigger: {
            trigger: document.documentElement,
            start: 'top top',
            end: 'bottom bottom',
            scrub: 0.9,
          },
        });
      }

      // Subtle cursor depth drift on desktop pointers
      if (window.matchMedia('(pointer: fine)').matches && patternMouseRef.current) {
        const qx = gsap.quickTo(patternMouseRef.current, 'x', {
          duration: 1.1,
          ease: 'power3.out',
        });
        const qy = gsap.quickTo(patternMouseRef.current, 'y', {
          duration: 1.1,
          ease: 'power3.out',
        });

        const onMove = (e) => {
          const nx = e.clientX / window.innerWidth - 0.5;
          const ny = e.clientY / window.innerHeight - 0.5;
          qx(nx * -18);
          qy(ny * -18);
        };

        window.addEventListener('mousemove', onMove);
        removeMouse = () => window.removeEventListener('mousemove', onMove);
      }
    }, rootRef);

    return () => {
      if (removeMouse) removeMouse();
      ctx.revert();
    };
  }, []);

  return (
    <div
      className="ar-backdrop"
      ref={rootRef}
      aria-hidden="true"
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 0,
        overflow: 'hidden',
        pointerEvents: 'none',
      }}
    >
      {/* Subtle warm editorial paper light */}
      <div ref={glowRef} className="ar-bd-paper-light" />

      {/* Official Aura app seamless celestial line-art wallpaper with scroll & cursor parallax */}
      <div ref={patternScrollRef} className="ar-bd-pattern-scroll">
        <div ref={patternMouseRef} className="ar-bd-pattern-tile" />
      </div>

      {/* Soft center vignette so headlines stay crisp while edges show delicate celestial detail */}
      <div className="ar-bd-vignette" />
    </div>
  );
}
