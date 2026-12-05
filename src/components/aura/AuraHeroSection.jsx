import React, { useEffect, useRef } from 'react';
import { ArrowRight } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { PLAY_STORE_URL } from './DownloadAuraSection';

gsap.registerPlugin(ScrollTrigger);

export default function AuraHeroSection({ onDiscoverClick }) {
  const heroRef = useRef(null);
  const stageRef = useRef(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !heroRef.current) return;

    let removeMouse = null;

    const ctx = gsap.context(() => {
      gsap.from('.ar-hero-reveal', {
        y: 24,
        opacity: 0,
        duration: 0.85,
        stagger: 0.08,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      });

      const tiles = gsap.utils.toArray('.ar-k-tile');
      tiles.forEach((tile, i) => {
        const dir = i % 2 === 0 ? -1 : 1;

        // Subtle continuous ambient float
        gsap.to(tile, {
          y: dir * 10,
          duration: 3 + i * 0.4,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
        });

        // Scroll parallax drift
        gsap.to(tile, {
          yPercent: dir * 8,
          ease: 'none',
          scrollTrigger: {
            trigger: heroRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        });
      });

      // Subtle mouse drift on fine pointers
      if (window.matchMedia('(pointer: fine)').matches && stageRef.current) {
        const movers = tiles.map((el, i) => ({
          depth: i === 1 || i === 2 ? 18 : 10,
          qx: gsap.quickTo(el, 'x', { duration: 0.7, ease: 'power3.out' }),
        }));

        const onMove = (e) => {
          const nx = e.clientX / window.innerWidth - 0.5;
          movers.forEach((m, idx) => {
            m.qx(nx * m.depth * (idx % 2 === 0 ? 1 : -1));
          });
        };

        const el = heroRef.current;
        el.addEventListener('mousemove', onMove);
        removeMouse = () => el.removeEventListener('mousemove', onMove);
      }
    }, heroRef);

    return () => {
      if (removeMouse) removeMouse();
      ctx.revert();
    };
  }, []);

  return (
    <section className="ar-hero" id="top" ref={heroRef}>
      <div className="ar-container">
        <div className="ar-hero-center">
          <h1 className="ar-hero-title ar-hero-reveal">
            Your Cosmic Dating Companion.
          </h1>
          <p className="ar-hero-sub ar-hero-reveal">
            Where celestial alignment meets modern romance.
          </p>
          <div className="ar-hero-actions ar-hero-reveal">
            <a
              href={PLAY_STORE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="ar-btn ar-btn-dark"
            >
              <span>Download on Google Play</span>
              <ArrowRight size={15} />
            </a>
            <button
              type="button"
              className="ar-btn ar-btn-outline"
              onClick={onDiscoverClick}
            >
              <span>Explore Aura</span>
            </button>
          </div>
        </div>

        <div className="ar-kinetic-stage" ref={stageRef}>
          <div className="ar-k-tile ar-k-photo ar-k-hide-sm ar-hero-reveal">
            <video
              src="/aura/hero-video-park.mp4"
              poster="/aura/hero-poster.webp"
              autoPlay
              muted
              loop
              playsInline
              aria-label="Couple walking and laughing in a park"
            />
          </div>

          <div className="ar-k-tile ar-k-phone ar-hero-reveal">
            <img
              src="/aura/app_screens/real_synastry_veronica.webp"
              alt="Aura 36-Guna and Mulank synastry report"
              loading="eager"
            />
          </div>

          <div className="ar-k-tile ar-k-phone ar-hero-reveal">
            <img
              src="/aura/app_screens/real_birthchart_signs.webp"
              alt="Aura Vedic and Western birth chart"
              loading="eager"
            />
          </div>

          <div className="ar-k-tile ar-k-photo ar-k-hide-sm ar-hero-reveal">
            <img
              src="/aura/real-4.webp"
              alt="Couple sharing candlelit dinner"
              loading="eager"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
