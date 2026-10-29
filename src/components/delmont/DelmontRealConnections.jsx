import React, { useRef, useEffect, useState } from 'react';
import { Pause, Play, ArrowUpRight } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const INTENTION_PILLARS = [
  {
    number: '01',
    label: 'Personality & Values',
    text: 'Aura is designed for people who want to go beyond surface-level profiles to understand what truly grounds someone.',
  },
  {
    number: '02',
    label: 'Energies That Complement',
    text: 'Discover how your temperaments, communication styles, and natural rhythms align before taking the next step.',
  },
  {
    number: '03',
    label: 'Guided by the Stars',
    text: 'Combines the familiarity of modern dating with astrological insights to give you another perspective when meeting someone new.',
  },
];

export default function DelmontRealConnections({ onJoinClick }) {
  const videoRef = useRef(null);
  const sectionRef = useRef(null);
  const headlineRef = useRef(null);
  const leftColRef = useRef(null);
  const pillarsRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(true);

  const togglePlay = () => {
    if (!videoRef.current) return;
    if (isPlaying) {
      videoRef.current.pause();
      setIsPlaying(false);
    } else {
      videoRef.current.play();
      setIsPlaying(true);
    }
  };

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      // Headline reveal on scroll
      gsap.from(headlineRef.current, {
        y: 50,
        opacity: 0,
        duration: 1.1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: headlineRef.current,
          start: 'top 80%',
          once: true,
        },
      });

      // Left column slide in
      if (leftColRef.current) {
        gsap.from(leftColRef.current, {
          x: -40,
          opacity: 0,
          duration: 1.0,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: leftColRef.current,
            start: 'top 78%',
            once: true,
          },
        });
      }

      // Pillar items stagger
      if (pillarsRef.current) {
        gsap.from(pillarsRef.current.querySelectorAll('.rc-pillar-item'), {
          y: 30,
          opacity: 0,
          duration: 0.7,
          stagger: 0.15,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: pillarsRef.current,
            start: 'top 80%',
            once: true,
          },
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section className="delmont-rc-section" id="connections" ref={sectionRef}>
      {/* Section editorial header */}
      <div className="delmont-rc-header" ref={headlineRef}>
        <div className="delmont-hero-pill" style={{ marginBottom: '20px' }}>
          <span className="delmont-hero-pill-dot" />
          <span>Real Connections</span>
        </div>
        <h2 className="delmont-rc-title">
          Meet people who{' '}
          <em>match your energy.</em>
        </h2>
        <p className="delmont-rc-subtitle">
          Your Aura is unique. Your personality is unique. And the way you connect with someone is unique. 
          Aura helps you discover people based not only on who they are, but also on how your energies may align.
        </p>
      </div>

      {/* Main editorial grid */}
      <div className="delmont-rc-grid">
        {/* LEFT: Editorial video with overlay information */}
        <div className="delmont-rc-video-panel" ref={leftColRef}>
          <div className="delmont-rc-video-frame">
            <video
              ref={videoRef}
              src="/aura/hero-video-park.mp4"
              poster="/aura/hero-poster.webp"
              autoPlay
              muted
              loop
              playsInline
              className="delmont-rc-video"
              aria-label="Two people sharing a quiet, meaningful moment in a sunlit park"
            />
            {/* Cinematic overlay gradient */}
            <div className="delmont-rc-video-overlay" />

            {/* Floating caption bottom-left */}
            <div className="delmont-rc-video-caption-wrap">
              <p className="delmont-rc-video-caption">
                "Your next connection might be closer to the stars than you think."
              </p>
              <div className="delmont-rc-video-meta">
                <span className="delmont-hero-pill-dot" style={{ background: '#22c55e' }} />
                <span>Connection in Motion</span>
              </div>
            </div>

            {/* Play/Pause control */}
            <button
              type="button"
              className="delmont-rc-play-btn"
              onClick={togglePlay}
              aria-label={isPlaying ? 'Pause video' : 'Play video'}
            >
              {isPlaying ? <Pause size={15} /> : <Play size={15} style={{ marginLeft: '2px' }} />}
            </button>
          </div>

          {/* Editorial pullquote below video */}
          <blockquote className="delmont-rc-pullquote">
            <span className="delmont-rc-pullquote-mark">"</span>
            <p>
              Your Aura is unique. Your personality is unique. And the way you connect with someone is unique.
            </p>
          </blockquote>
        </div>

        {/* RIGHT: Three Intention Pillars */}
        <div className="delmont-rc-copy-col">
          <div style={{ marginBottom: '28px' }}>
            <h3 style={{ fontFamily: 'var(--delmont-font-serif)', fontSize: '1.75rem', color: 'var(--delmont-cream)', marginBottom: '12px' }}>
              Dating with intention.
            </h3>
            <p style={{ color: 'var(--delmont-cream-muted)', lineHeight: '1.7', fontSize: '1rem', margin: 0 }}>
              We believe dating shouldn't be about collecting matches. It should be about finding the right people to connect with. Aura is built around the idea that compatibility can be explored from more than one perspective — your interests, your personality, your values, and even the stars.
            </p>
          </div>

          <div className="delmont-rc-pillars" ref={pillarsRef}>
            {INTENTION_PILLARS.map((pillar) => (
              <div className="rc-pillar-item" key={pillar.number}>
                <div className="rc-pillar-number">{pillar.number}</div>
                <div className="rc-pillar-body">
                  <div className="rc-pillar-label">{pillar.label}</div>
                  <p className="rc-pillar-text">{pillar.text}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Gold accent rule + CTA */}
          <div className="delmont-rc-cta-wrap">
            <div className="delmont-rc-gold-rule" />
            <p className="delmont-rc-manifesto">
              Because finding someone is easy.{' '}
              <strong>Finding someone who truly connects with you is what matters.</strong>
            </p>
            {onJoinClick && (
              <button
                type="button"
                className="delmont-btn delmont-btn-ghost-gold"
                onClick={onJoinClick}
                style={{ marginTop: '24px', display: 'inline-flex', alignItems: 'center', gap: '8px' }}
              >
                <span>Join Aura</span>
                <ArrowUpRight size={16} />
              </button>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
