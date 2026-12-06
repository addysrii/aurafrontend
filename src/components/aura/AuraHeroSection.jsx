import React, { useEffect, useRef, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function AuraHeroSection({ onDiscoverClick, onWaitlistClick }) {
  const heroRef = useRef(null);
  const videoWrapRef = useRef(null);
  const topWordRef = useRef(null);
  const bottomWordRef = useRef(null);
  const [isPortraitMobile, setIsPortraitMobile] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth < 768 : false
  );
  const [prefersReduced, setPrefersReduced] = useState(() =>
    typeof window !== 'undefined'
      ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
      : false
  );

  useEffect(() => {
    const mqMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onMotionChange = (e) => setPrefersReduced(e.matches);
    const onResize = () => setIsPortraitMobile(window.innerWidth < 768);

    mqMotion.addEventListener('change', onMotionChange);
    window.addEventListener('resize', onResize, { passive: true });
    return () => {
      mqMotion.removeEventListener('change', onMotionChange);
      window.removeEventListener('resize', onResize);
    };
  }, []);

  useEffect(() => {
    if (prefersReduced || !heroRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.ar-cm-word-inner',
        { yPercent: 105, opacity: 0 },
        {
          yPercent: 0,
          opacity: 1,
          duration: 1.0,
          stagger: 0.14,
          ease: 'power3.out',
          delay: 0.12,
        }
      );

      gsap.fromTo(
        '.ar-cm-fade',
        { y: 18, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          stagger: 0.1,
          ease: 'power2.out',
          delay: 0.35,
        }
      );

      gsap.to(videoWrapRef.current, {
        yPercent: 10,
        scale: 1.05,
        ease: 'none',
        scrollTrigger: {
          trigger: heroRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      });

      gsap.to(topWordRef.current, {
        xPercent: -6,
        opacity: 0.4,
        ease: 'none',
        scrollTrigger: {
          trigger: heroRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      });

      gsap.to(bottomWordRef.current, {
        xPercent: 6,
        opacity: 0.4,
        ease: 'none',
        scrollTrigger: {
          trigger: heroRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      });
    }, heroRef);

    return () => ctx.revert();
  }, [prefersReduced]);

  return (
    <section className="ar-cm-hero" id="top" ref={heroRef}>
      {/* Full-Bleed Unobstructed Cinematic Film */}
      <div className="ar-cm-media" ref={videoWrapRef} aria-hidden="true">
        {prefersReduced ? (
          <img
            src="/aura/hero-poster.webp"
            alt=""
            className="ar-cm-video"
          />
        ) : (
          <video
            key={isPortraitMobile ? 'mobile-date' : 'desktop-park'}
            className="ar-cm-video"
            src={isPortraitMobile ? '/assets/bg.mp4' : '/aura/hero-video-park.mp4'}
            poster="/aura/hero-poster.webp"
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
          />
        )}
        <div className="ar-cm-scrim" />
      </div>

      {/* Diagonal Editorial Framing Overlay */}
      <div className="ar-cm-frame">
        {/* Top-Left Giant Display Wordmark */}
        <h1 className="ar-cm-sr-only">Aura Dating — Your Cosmic Dating Companion.</h1>

        <div className="ar-cm-top-left" ref={topWordRef} aria-hidden="true">
          <span className="ar-cm-word-mask">
            <span className="ar-cm-word-inner ar-cm-display">AURA</span>
          </span>
        </div>

        {/* Bottom-Left Tagline & Champagne-Cream CTA */}
        <div className="ar-cm-bottom-left">
          <p className="ar-cm-tagline ar-cm-fade">
            Your Cosmic Dating Companion.
            <br />
            Where celestial alignment meets modern romance.
          </p>

          <div className="ar-cm-actions ar-cm-fade">
            <button
              type="button"
              className="ar-cm-btn-primary"
              onClick={onWaitlistClick}
            >
              <span>Join the Waitlist</span>
              <ArrowUpRight size={15} />
            </button>
            <button
              type="button"
              className="ar-cm-btn-secondary"
              onClick={onDiscoverClick}
            >
              <span>Explore Aura</span>
            </button>
          </div>
        </div>

        {/* Bottom-Right Giant Display Wordmark */}
        <div className="ar-cm-bottom-right" ref={bottomWordRef} aria-hidden="true">
          <span className="ar-cm-word-mask">
            <span className="ar-cm-word-inner ar-cm-display">DATING</span>
          </span>
        </div>
      </div>
    </section>
  );
}
