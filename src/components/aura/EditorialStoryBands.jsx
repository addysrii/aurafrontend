import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { Sparkles } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

import '../../styles/aura-editorial-v2.css';

gsap.registerPlugin(ScrollTrigger);

const Q_PREFIX = 'What if the stars introduced you ';
const Q_EM = 'before';
const Q_SUFFIX = ' you said hello?';
const Q_FULL = Q_PREFIX + Q_EM + Q_SUFFIX;

/**
 * Scroll-triggered editorial typewriter question band placed right before "Inside the App".
 */
export function EditorialTypewriterQuestionBand() {
  const wrapRef = useRef(null);
  const sectionRef = useRef(null);
  const corridorRef = useRef(null);
  const pathRef = useRef(null);
  const planeRef = useRef(null);
  const startedRef = useRef(false);
  const autoScrollRef = useRef({ rafId: 0, timerId: 0, active: false });
  const [typedCount, setTypedCount] = useState(() =>
    typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
      ? Q_FULL.length
      : 0
  );

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return undefined;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return undefined;

    const cancelAutoScroll = () => {
      const state = autoScrollRef.current;
      if (state.timerId) {
        window.clearTimeout(state.timerId);
        state.timerId = 0;
      }
      if (state.rafId) {
        window.cancelAnimationFrame(state.rafId);
        state.rafId = 0;
      }
      state.active = false;
    };

    const autoGlideToDiscover = () => {
      const targetEl = document.getElementById('discover');
      if (!targetEl) return;

      cancelAutoScroll();
      const startY = window.scrollY;
      const targetY = Math.round(targetEl.getBoundingClientRect().top + window.scrollY - 66);
      if (targetY <= startY + 24) return;

      const duration = 2200;
      const startTime = performance.now();
      autoScrollRef.current.active = true;

      const step = (now) => {
        if (!autoScrollRef.current.active) return;
        const t = Math.min(1, (now - startTime) / duration);
        const eased = -(Math.cos(Math.PI * t) - 1) / 2;
        window.scrollTo({
          top: Math.round(startY + (targetY - startY) * eased),
          behavior: 'instant',
        });
        ScrollTrigger.update();
        if (t < 1) {
          autoScrollRef.current.rafId = window.requestAnimationFrame(step);
        } else {
          autoScrollRef.current.active = false;
          autoScrollRef.current.rafId = 0;
        }
      };

      autoScrollRef.current.rafId = window.requestAnimationFrame(step);
    };

    const onUserIntent = () => cancelAutoScroll();
    const onKeyDown = (e) => {
      if (['ArrowDown', 'ArrowUp', 'PageDown', 'PageUp', 'Space', ' '].includes(e.key)) {
        cancelAutoScroll();
      }
    };
    window.addEventListener('wheel', onUserIntent, { passive: true });
    window.addEventListener('touchstart', onUserIntent, { passive: true });
    window.addEventListener('keydown', onKeyDown);

    let timerId = 0;

    const startTyping = () => {
      if (startedRef.current) return;
      startedRef.current = true;

      let idx = 0;
      const step = () => {
        idx += 1;
        setTypedCount(idx);
        if (idx < Q_FULL.length) {
          const delay = idx === Q_PREFIX.length ? 220 : 40 + Math.random() * 18;
          timerId = window.setTimeout(step, delay);
        } else {
          autoScrollRef.current.timerId = window.setTimeout(() => {
            autoGlideToDiscover();
          }, 800);
        }
      };
      timerId = window.setTimeout(step, 180);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          startTyping();
          observer.disconnect();
        }
      },
      { threshold: 0.32 }
    );

    observer.observe(el);
    return () => {
      observer.disconnect();
      window.clearTimeout(timerId);
      cancelAutoScroll();
      window.removeEventListener('wheel', onUserIntent);
      window.removeEventListener('touchstart', onUserIntent);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, []);

  useLayoutEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !wrapRef.current) return;

    const ctx = gsap.context(() => {
      const pathEl = pathRef.current;
      const planeEl = planeRef.current;
      const corridorEl = corridorRef.current;
      if (pathEl && planeEl && corridorEl) {
        const totalLength = pathEl.getTotalLength();
        gsap.set(pathEl, { strokeDasharray: totalLength, strokeDashoffset: totalLength });

        const updatePlane = (progress) => {
          const p = Math.max(0, Math.min(1, progress));
          const len = p * totalLength;
          const pt = pathEl.getPointAtLength(len);
          const nextPt = pathEl.getPointAtLength(Math.min(totalLength, len + 4));
          const angleDeg = (Math.atan2(nextPt.y - pt.y, nextPt.x - pt.x) * 180) / Math.PI;

          const svgRect = pathEl.ownerSVGElement.getBoundingClientRect();
          const corrRect = corridorEl.getBoundingClientRect();
          const scaleX = svgRect.width / 400;
          const scaleY = svgRect.height / 420;
          const x = (pt.x - 200) * scaleX;
          const y = pt.y * scaleY + (svgRect.top - corrRect.top);

          gsap.set(planeEl, {
            x,
            y,
            rotation: angleDeg + 45,
            scale: 0.9 + Math.sin(p * Math.PI) * 0.22,
            opacity: p > 0.95 ? (1 - p) / 0.05 : 1,
          });
          gsap.set(pathEl, { strokeDashoffset: totalLength * (1 - p) });
        };

        updatePlane(0.02);

        ScrollTrigger.create({
          trigger: corridorEl,
          start: 'top 90%',
          end: 'bottom 28%',
          scrub: 0.4,
          onUpdate: (self) => updatePlane(self.progress),
        });
      }
    }, wrapRef);

    return () => ctx.revert();
  }, []);

  const handleFollowDown = () => {
    document.getElementById('discover')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="ev2-root" ref={wrapRef} style={{ minHeight: 'auto', background: 'transparent' }}>
      <section
        ref={sectionRef}
        id="editorial-question"
        className="ev2-question-screen"
        style={{
          minHeight: '58svh',
          paddingTop: 'clamp(72px, 10vh, 112px)',
          paddingBottom: 'clamp(16px, 3vh, 32px)',
        }}
      >
        <div className="ev2-hero-kicker">
          <Sparkles size={12} />
          <span>A Different Way To Meet</span>
        </div>

        <h2 className="ev2-hero-title" aria-label={Q_FULL}>
          <span className="ev2-type-ghost" aria-hidden="true">
            {Q_PREFIX}
            <em>{Q_EM}</em>
            {Q_SUFFIX}
          </span>
          <span className="ev2-type-live" aria-hidden="true">
            {Q_PREFIX.slice(0, Math.min(typedCount, Q_PREFIX.length))}
            {typedCount > Q_PREFIX.length && (
              <em>
                {Q_EM.slice(0, Math.min(typedCount - Q_PREFIX.length, Q_EM.length))}
              </em>
            )}
            {typedCount > Q_PREFIX.length + Q_EM.length &&
              Q_SUFFIX.slice(0, typedCount - Q_PREFIX.length - Q_EM.length)}
            <span className={`ev2-type-cursor ${typedCount >= Q_FULL.length ? 'is-done' : ''}`} />
          </span>
        </h2>

        <p className="ev2-hero-sub">
          Your birth chart meets everyone. You only meet the ones truly aligned with you.
        </p>

        <button
          type="button"
          className="ev2-hero-scroll-cue"
          onClick={handleFollowDown}
          aria-label="Follow down to Inside Aura"
        >
          <span>Follow down</span>
          <span className="ev2-hero-scroll-line" aria-hidden="true" />
        </button>
      </section>

      {/* Curved Golden Paper Plane Flight Corridor leading straight into Inside Aura */}
      <div className="ev2-flight-corridor" ref={corridorRef} aria-hidden="true">
        <svg className="ev2-flight-svg" viewBox="0 0 400 420" preserveAspectRatio="none">
          <path
            className="ev2-flight-path-bg"
            d="M 200 10 C 340 95, 65 200, 295 300 C 345 322, 235 375, 200 412"
          />
          <path
            ref={pathRef}
            className="ev2-flight-path-active"
            d="M 200 10 C 340 95, 65 200, 295 300 C 345 322, 235 375, 200 412"
          />
        </svg>

        <div className="ev2-plane-carrier" ref={planeRef}>
          <svg className="ev2-plane-svg" viewBox="0 0 64 64" fill="none">
            <path
              d="M57 7L27 37L6 28L57 7Z"
              fill="#FAF8F3"
              stroke="#9A793E"
              strokeWidth="2.2"
              strokeLinejoin="round"
            />
            <path
              d="M57 7L36 58L27 37L57 7Z"
              fill="#E8D2A4"
              stroke="#9A793E"
              strokeWidth="2.2"
              strokeLinejoin="round"
            />
            <path
              d="M27 37L36 58L26 48L27 37Z"
              fill="#C9A86A"
              stroke="#9A793E"
              strokeWidth="1.8"
              strokeLinejoin="round"
            />
          </svg>
        </div>
      </div>
    </div>
  );
}

const POSTCARDS = [
  {
    id: 'm-pc-1',
    cls: 'ev2-pc-1',
    tag: 'Chart Note · 01',
    photo: '/aura/real-1.webp',
    note: "Venus in Pisces. Says 'I'm chill.' Falls completely when it's real.",
    meta: 'Emotional Depth · 7th House Trine',
    fromX: -64,
    fromRot: -10,
    speedY: -26,
  },
  {
    id: 'm-pc-2',
    cls: 'ev2-pc-2',
    tag: 'Chart Note · 02',
    photo: '/aura/real-2.webp',
    note: 'Moon in Scorpio. Guards their heart carefully — then gives all of it.',
    meta: 'Intimacy Rhythm · Water Alignment',
    fromX: 38,
    fromRot: 9,
    speedY: -48,
  },
  {
    id: 'm-pc-3',
    cls: 'ev2-pc-3',
    tag: 'Chart Note · 03',
    note: 'Laughs right before saying something deeply honest.',
    meta: 'Mercury in Sagittarius',
    fromX: 70,
    fromRot: -9,
    speedY: -20,
  },
  {
    id: 'm-pc-4',
    cls: 'ev2-pc-4',
    tag: 'Chart Note · 04',
    photo: '/aura/real-3.webp',
    note: "Says 'easygoing.' Means fiercely devoted to the right person.",
    meta: 'Rising Sign · Taurus Ascendant',
    fromX: -54,
    fromRot: 8,
    speedY: -40,
  },
  {
    id: 'm-pc-5',
    cls: 'ev2-pc-5',
    tag: 'Chart Note · 05',
    photo: '/aura/real-4.webp',
    note: 'Remembers how you take your coffee before your last name.',
    meta: 'Synastry Resonance · 94%',
    fromX: 56,
    fromRot: -8,
    speedY: -30,
  },
];

const RIBBON_CARDS = [
  { src: '/aura/real-1.webp', caption: 'Golden hour · Unhurried' },
  { src: '/aura/real-2.webp', caption: 'Moon trine Moon · Instant ease' },
  { src: '/aura/hero-poster.webp', caption: 'Slow walks · Real presence' },
  { src: '/aura/real-3.webp', caption: 'Venus conjunct Sun · Warmth' },
  { src: '/aura/real-4.webp', caption: '2 AM talks · No small talk' },
  { src: '/aura/synastry-footer.webp', caption: 'Written in your chart' },
  { src: '/aura/real-1.webp', caption: 'Quiet certainty · Aligned' },
];

const NARRATIVE_LEAD =
  "While you’re at work, with friends, living your actual life, Aura is reading thousands of charts. Not matching keywords. Testing for resonance.";

function ScrubWords({ text }) {
  return (
    <>
      {text.split(' ').map((word, idx) => (
        <React.Fragment key={idx}>
          <span className="ev2-split-word">{word}</span>{' '}
        </React.Fragment>
      ))}
    </>
  );
}

/**
 * Obsidian Black Postcard Band + Sweeping Diagonal Photo Ribbon (from V2)
 * Scoped inside .ev2-root variables so it blends seamlessly into HomePage.
 */
export function EditorialProfilesAndSkyBand() {
  const wrapRef = useRef(null);
  const ribbonTrackRef = useRef(null);

  useLayoutEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !wrapRef.current) return;

    const ctx = gsap.context(() => {
      // Multi-speed scattered postcards fly-in & parallax
      gsap.utils.toArray('.ev2-postcard').forEach((card, idx) => {
        const cfg = POSTCARDS[idx] || { fromX: 0, fromRot: 0, speedY: -28 };
        gsap.fromTo(
          card,
          { x: cfg.fromX, y: 70, rotate: cfg.fromRot, opacity: 0.15, scale: 0.92 },
          {
            x: 0,
            y: 0,
            opacity: 1,
            scale: 1,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: card,
              start: 'top 92%',
              end: 'top 56%',
              scrub: 0.5,
            },
          }
        );

        gsap.to(card, {
          y: cfg.speedY,
          ease: 'none',
          scrollTrigger: {
            trigger: '.ev2-dark-band',
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        });
      });

      // Sweeping diagonal photo ribbon scrub
      if (ribbonTrackRef.current) {
        gsap.fromTo(
          ribbonTrackRef.current,
          { xPercent: 14 },
          {
            xPercent: -38,
            ease: 'none',
            scrollTrigger: {
              trigger: '.ev2-ribbon-section',
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.65,
            },
          }
        );
      }

      // Word-by-word scrubbed reading highlight
      gsap.fromTo(
        '.ev2-narrative-lead .ev2-split-word',
        { opacity: 0.18, y: 8 },
        {
          opacity: 1,
          y: 0,
          stagger: 0.04,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: '.ev2-narrative-lead',
            start: 'top 88%',
            end: 'bottom 52%',
            scrub: 0.5,
          },
        }
      );
    }, wrapRef);

    return () => ctx.revert();
  }, []);

  return (
    <div className="ev2-root" ref={wrapRef} style={{ minHeight: 'auto', background: 'transparent' }}>
      {/* Obsidian Black Contrast Band — "I notice what profiles hide" */}
      <section className="ev2-dark-band" id="editorial-notes">
        <div className="ev2-container">
          <div className="ev2-dark-header">
            <span className="ev2-eyebrow-gold">Beyond The Bio</span>
            <h2 className="ev2-dark-title">
              I notice what <em>profiles hide.</em>
            </h2>
            <p className="ev2-dark-sub">
              Swiping judges a split-second photo. Aura reads your natal chart, your emotional rhythm, and the quiet patterns that actually make two people last.
            </p>
          </div>

          <div className="ev2-postcards-grid">
            {POSTCARDS.map((card) => (
              <article key={card.id} className={`ev2-postcard ${card.cls}`}>
                <div className="ev2-postcard-top">
                  <span>{card.tag}</span>
                  <span className="ev2-postcard-stamp" aria-hidden="true">
                    ✦
                  </span>
                </div>
                {card.photo && (
                  <img
                    src={card.photo}
                    alt=""
                    className="ev2-postcard-photo"
                    loading="lazy"
                    decoding="async"
                  />
                )}
                <p className="ev2-postcard-note">“{card.note}”</p>
                <span className="ev2-postcard-meta">{card.meta}</span>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Diagonal Sweeping Ribbon — "Then I look across the sky" */}
      <section className="ev2-ribbon-section" id="editorial-sky-ribbon">
        <div className="ev2-container">
          <div className="ev2-ribbon-heading">
            <h2 className="ev2-section-title">
              Then I look <em>across the sky.</em>
            </h2>
          </div>
        </div>

        <div className="ev2-ribbon-viewport" aria-hidden="true">
          <div className="ev2-ribbon-track" ref={ribbonTrackRef}>
            {RIBBON_CARDS.map((card, idx) => (
              <div key={idx} className="ev2-ribbon-card">
                <img src={card.src} alt="" loading="lazy" decoding="async" />
                <div className="ev2-ribbon-caption">{card.caption}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="ev2-container">
          <div className="ev2-narrative-copy">
            <p className="ev2-narrative-lead">
              <ScrubWords text={NARRATIVE_LEAD} />
            </p>
            <p className="ev2-narrative-body">
              The things that make two people work aren’t in any bio. They’re written in the rhythm of how someone loves, the aspects between your Moons, and the quiet shape of how you protect your energy.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}

/**
 * "& then your phone lights up" — Polaroid Match Reveal Band (from V2)
 */
export function EditorialMatchRevealBand() {
  const wrapRef = useRef(null);

  useLayoutEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !wrapRef.current) return;

    const ctx = gsap.context(() => {
      const matchTl = gsap.timeline({
        scrollTrigger: {
          trigger: '.ev2-match-card-wrap',
          start: 'top 86%',
          end: 'top 28%',
          scrub: 0.6,
        },
      });

      matchTl
        .fromTo(
          '.ev2-match-phone',
          { y: 56, scale: 0.9, opacity: 0.15 },
          { y: 0, scale: 1, opacity: 1, duration: 1.6, ease: 'power3.out' },
          0
        )
        .fromTo(
          '.ev2-polaroid-mini.left',
          { x: 34, rotate: 0, scale: 0.88 },
          { x: 14, rotate: -9, scale: 1, duration: 1.5, ease: 'power2.out' },
          0.35
        )
        .fromTo(
          '.ev2-polaroid-mini.right',
          { x: -34, rotate: 0, scale: 0.88 },
          { x: -14, rotate: 8, scale: 1, duration: 1.5, ease: 'power2.out' },
          0.35
        )
        .fromTo(
          '.ev2-match-score',
          { scale: 0.82, opacity: 0.2, y: 12 },
          { scale: 1, opacity: 1, y: 0, duration: 1.2, ease: 'back.out(1.6)' },
          0.7
        );
    }, wrapRef);

    return () => ctx.revert();
  }, []);

  return (
    <div className="ev2-root" ref={wrapRef} style={{ minHeight: 'auto', background: 'transparent' }}>
      <section className="ev2-match-section" id="editorial-match-reveal">
        <div className="ev2-container">
          <h2 className="ev2-section-title">
            &amp; then your phone <em>lights up.</em>
          </h2>

          <div className="ev2-match-card-wrap">
            <div className="ev2-match-phone">
              <div className="ev2-aura-orb" aria-hidden="true" />

              <div className="ev2-scrapbook-photos">
                <div className="ev2-polaroid-mini left">
                  <img src="/aura/real-1.webp" alt="" loading="lazy" />
                </div>
                <div className="ev2-polaroid-mini right">
                  <img src="/aura/real-4.webp" alt="" loading="lazy" />
                </div>
              </div>

              <div className="ev2-match-score">
                <Sparkles size={12} />
                <span>94% Cosmic Synastry</span>
              </div>

              <p className="ev2-match-quote">
                “Out of 2,347 charts, this one felt different. You both guard your energy the same way. Carefully at first. Then all at once.”
              </p>
              <p className="ev2-match-meta">
                Moon trine Venus · Mercury conjunct Ascendant · Shared Pace
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
