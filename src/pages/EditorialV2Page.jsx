import React, { useEffect, useLayoutEffect, useRef, useState, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Check, Loader2, Sparkles, Smartphone } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

import '../styles/aura-editorial-v2.css';

gsap.registerPlugin(ScrollTrigger);

const LAUNCH_TARGET_ISO = '2026-12-16T00:00:00+05:30';
const GOOGLE_FORM_URL =
  'https://docs.google.com/forms/d/e/1FAIpQLSdTa97UvK1PMcJTWzlUZKOVTWozKS2L-PSy_5CEj3z2VCaZpg/formResponse';

function getCountdown(targetMs) {
  const diff = Math.max(0, targetMs - Date.now());
  const totalSec = Math.floor(diff / 1000);
  return {
    days: String(Math.floor(totalSec / 86400)).padStart(2, '0'),
    hours: String(Math.floor((totalSec % 86400) / 3600)).padStart(2, '0'),
    mins: String(Math.floor((totalSec % 3600) / 60)).padStart(2, '0'),
    secs: String(totalSec % 60).padStart(2, '0'),
  };
}

const HERO_QUESTION_PREFIX = 'What if the stars introduced you ';
const HERO_QUESTION_EM = 'before';
const HERO_QUESTION_SUFFIX = ' you said hello?';
const HERO_QUESTION_FULL = HERO_QUESTION_PREFIX + HERO_QUESTION_EM + HERO_QUESTION_SUFFIX;

const HERO_SPARKLES = [
  { left: '14%', top: '20%', size: 12, dur: '6.5s' },
  { left: '84%', top: '18%', size: 16, dur: '8.2s' },
  { left: '22%', top: '62%', size: 10, dur: '7.4s' },
  { left: '78%', top: '58%', size: 14, dur: '6.9s' },
  { left: '52%', top: '12%', size: 9, dur: '7.8s' },
  { left: '90%', top: '42%', size: 11, dur: '8.8s' },
];

const POSTCARDS = [
  {
    id: 'pc-1',
    cls: 'ev2-pc-1',
    tag: 'Chart Note · 01',
    photo: '/aura/real-1.webp',
    note: "Venus in Pisces. Says 'I'm chill.' Falls completely when it's real.",
    meta: 'Emotional Depth · 7th House Trine',
    fromX: -70,
    fromRot: -11,
    speedY: -28,
  },
  {
    id: 'pc-2',
    cls: 'ev2-pc-2',
    tag: 'Chart Note · 02',
    photo: '/aura/real-2.webp',
    note: 'Moon in Scorpio. Guards their heart carefully — then gives all of it.',
    meta: 'Intimacy Rhythm · Water Alignment',
    fromX: 40,
    fromRot: 10,
    speedY: -54,
  },
  {
    id: 'pc-3',
    cls: 'ev2-pc-3',
    tag: 'Chart Note · 03',
    note: 'Laughs right before saying something deeply honest.',
    meta: 'Mercury in Sagittarius',
    fromX: 80,
    fromRot: -10,
    speedY: -22,
  },
  {
    id: 'pc-4',
    cls: 'ev2-pc-4',
    tag: 'Chart Note · 04',
    photo: '/aura/real-3.webp',
    note: "Says 'easygoing.' Means fiercely devoted to the right person.",
    meta: 'Rising Sign · Taurus Ascendant',
    fromX: -60,
    fromRot: 9,
    speedY: -44,
  },
  {
    id: 'pc-5',
    cls: 'ev2-pc-5',
    tag: 'Chart Note · 05',
    photo: '/aura/real-4.webp',
    note: 'Remembers how you take your coffee before your last name.',
    meta: 'Synastry Resonance · 94%',
    fromX: 65,
    fromRot: -9,
    speedY: -34,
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

const APP_SCREENS = [
  {
    id: 'chart',
    label: 'Birth Chart',
    src: '/aura/app_screens/real_birthchart_signs.webp',
    desc: 'Your Vedic Sun, Moon sign, Western Sun, and Rising Life Houses — mapped automatically from your birth details.',
  },
  {
    id: 'synastry',
    label: 'Synastry Match',
    src: '/aura/app_screens/real_synastry_veronica.webp',
    desc: 'See emotional safety, communication rhythm, and planetary chemistry before you ever send a first message.',
  },
  {
    id: 'misshearts',
    label: 'Miss Hearts AI',
    src: '/aura/app_screens/real_miss_hearts_ai.webp',
    desc: 'Your 24/7 cosmic dating companion helps decode your match, craft thoughtful openers, and plan effortless dates.',
  },
  {
    id: 'chat',
    label: 'Intentional Chat',
    src: '/aura/app_screens/real_chat_veronica.webp',
    desc: 'Conversations start with context and resonance — never another dry "hey" lost in a pile of swipes.',
  },
];

function RevealLine({ text, className = '' }) {
  return (
    <span className={`ev2-reveal-line ${className}`}>
      {text.split('').map((ch, idx) => (
        <span key={idx} className="ev2-split-char">
          {ch === ' ' ? '\u00A0' : ch}
        </span>
      ))}
    </span>
  );
}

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

export default function EditorialV2Page() {
  const rootRef = useRef(null);
  const flightCorridorRef = useRef(null);
  const flightPathRef = useRef(null);
  const planeRef = useRef(null);
  const answerSectionRef = useRef(null);
  const ribbonTrackRef = useRef(null);
  const listenSectionRef = useRef(null);
  const appDeviceRef = useRef(null);
  const autoScrollRef = useRef({ rafId: 0, timerId: 0, active: false });

  const [scrolled, setScrolled] = useState(false);
  const [phoneTab, setPhoneTab] = useState('misshearts');
  const [mascotWink, setMascotWink] = useState(false);
  const [typedCount, setTypedCount] = useState(() =>
    typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
      ? HERO_QUESTION_FULL.length
      : 0
  );
  const [activeScreen, setActiveScreen] = useState(APP_SCREENS[0]);
  const [targetMs] = useState(() => new Date(LAUNCH_TARGET_ISO).getTime());
  const [countdown, setCountdown] = useState(() => getCountdown(targetMs));

  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    age: '',
    city: '',
    interestedIn: 'Everyone',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  useEffect(() => {
    const tick = window.setInterval(() => setCountdown(getCountdown(targetMs)), 1000);
    return () => window.clearInterval(tick);
  }, [targetMs]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const cancelAutoScroll = useCallback(() => {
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
  }, []);

  const travelToAnswer = useCallback(() => {
    const targetEl = answerSectionRef.current;
    if (!targetEl) return;

    cancelAutoScroll();
    const startY = window.scrollY;
    const targetY = Math.round(targetEl.getBoundingClientRect().top + window.scrollY);
    if (Math.abs(targetY - startY) < 24) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      window.scrollTo({ top: targetY, behavior: 'instant' });
      return;
    }

    const duration = 2400;
    const startTime = performance.now();
    autoScrollRef.current.active = true;

    const step = (now) => {
      if (!autoScrollRef.current.active) return;
      const t = Math.min(1, (now - startTime) / duration);
      // Silky sine ease-in-out as the golden paper plane glides down to the answer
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
  }, [cancelAutoScroll]);

  // Editorial typewriter animation for the hero question -> 3D starlight travel into the Answer
  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const onUserIntent = () => cancelAutoScroll();
    const onKeyDown = (e) => {
      if (['ArrowDown', 'ArrowUp', 'PageDown', 'PageUp', 'Space', ' '].includes(e.key)) {
        cancelAutoScroll();
      }
    };
    window.addEventListener('wheel', onUserIntent, { passive: true });
    window.addEventListener('touchstart', onUserIntent, { passive: true });
    window.addEventListener('keydown', onKeyDown);

    let index = 0;
    let timerId = 0;

    const step = () => {
      index += 1;
      setTypedCount(index);

      if (index < HERO_QUESTION_FULL.length) {
        const baseDelay = index === HERO_QUESTION_PREFIX.length ? 220 : 42 + Math.random() * 18;
        timerId = window.setTimeout(step, baseDelay);
      } else {
        // Brief breath after typing finishes, then travel through the golden portal to the answer
        autoScrollRef.current.timerId = window.setTimeout(() => {
          if (window.scrollY < 40) {
            travelToAnswer();
          }
        }, 850);
      }
    };

    timerId = window.setTimeout(step, 340);
    return () => {
      window.clearTimeout(timerId);
      cancelAutoScroll();
      window.removeEventListener('wheel', onUserIntent);
      window.removeEventListener('touchstart', onUserIntent);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [cancelAutoScroll, travelToAnswer]);

  // Periodic Miss Hearts wink inside the frosted iPhone
  useEffect(() => {
    let timeoutId = 0;
    const intervalId = window.setInterval(() => {
      setMascotWink(true);
      timeoutId = window.setTimeout(() => setMascotWink(false), 380);
    }, 3600);
    return () => {
      window.clearInterval(intervalId);
      window.clearTimeout(timeoutId);
    };
  }, []);

  useLayoutEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !rootRef.current) return;

    const ctx = gsap.context(() => {
      // 1. Question -> Golden Paper Plane gliding down a curved flight path -> Answer
      gsap.from('.ev2-hero-kicker', { y: 14, opacity: 0, duration: 0.6, ease: 'power3.out' });

      const pathEl = flightPathRef.current;
      const planeEl = planeRef.current;
      const corridorEl = flightCorridorRef.current;
      if (pathEl && planeEl && corridorEl) {
        const totalLength = pathEl.getTotalLength();
        gsap.set(pathEl, { strokeDasharray: totalLength, strokeDashoffset: totalLength });

        const updatePlane = (progress) => {
          const p = Math.max(0, Math.min(1, progress));
          const len = p * totalLength;
          const pt = pathEl.getPointAtLength(len);
          const nextPt = pathEl.getPointAtLength(Math.min(totalLength, len + 4));
          const angleDeg = (Math.atan2(nextPt.y - pt.y, nextPt.x - pt.x) * 180) / Math.PI;

          // Map SVG viewBox (0..400 x 0..420) to corridor pixel offsets from center-top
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
          start: 'top 92%',
          end: 'bottom 28%',
          scrub: 0.4,
          onUpdate: (self) => updatePlane(self.progress),
        });
      }

      // Answer section reveal (never stuck invisible on mobile)
      gsap.fromTo(
        '.ev2-answer-section .ev2-container > *',
        { y: 22, opacity: 0.15 },
        {
          y: 0,
          opacity: 1,
          stagger: 0.1,
          duration: 0.75,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: answerSectionRef.current,
            start: 'top 92%',
            toggleActions: 'play none none none',
          },
        }
      );

      // 2. Section 2: Pinned on desktop, smooth non-pinned reveal on mobile
      const mm = gsap.matchMedia();
      mm.add('(min-width: 901px)', () => {
        const listenTl = gsap.timeline({
          scrollTrigger: {
            trigger: listenSectionRef.current,
            start: 'top top+=36',
            end: '+=1350',
            pin: true,
            anticipatePin: 1,
            scrub: 0.65,
          },
        });

        listenTl
          .fromTo(
            '.ev2-flank-left',
            { x: -50, opacity: 0.25 },
            { x: 0, opacity: 1, duration: 2, ease: 'power2.out' },
            0
          )
          .fromTo(
            '.ev2-flank-right',
            { x: 50, opacity: 0.25 },
            { x: 0, opacity: 1, duration: 2, ease: 'power2.out' },
            0.4
          )
          .fromTo(
            '.ev2-phone-shell',
            { y: 40, rotate: -2.2, scale: 0.95 },
            { y: 0, rotate: 0, scale: 1, duration: 2.2, ease: 'power2.out' },
            0
          )
          .fromTo(
            '.ev2-chat-step-1',
            { y: 22, opacity: 0, scale: 0.95 },
            { y: 0, opacity: 1, scale: 1, duration: 1.6, ease: 'power2.out' },
            1.2
          )
          .fromTo(
            '.ev2-chat-step-2',
            { y: 24, opacity: 0, scale: 0.95 },
            { y: 0, opacity: 1, scale: 1, duration: 1.8, ease: 'power2.out' },
            3.0
          )
          .fromTo(
            '.ev2-chat-step-3',
            { y: 18, opacity: 0, scale: 0.96 },
            { y: 0, opacity: 1, scale: 1, duration: 1.6, ease: 'power2.out' },
            4.8
          )
          .to('.ev2-phone-shell', { y: -14, rotate: 1.2, duration: 2, ease: 'none' }, 5.5);
      });

      mm.add('(max-width: 900px)', () => {
        gsap.fromTo(
          ['.ev2-chat-step-1', '.ev2-chat-step-2', '.ev2-chat-step-3'],
          { y: 18, opacity: 0.15 },
          {
            y: 0,
            opacity: 1,
            stagger: 0.18,
            duration: 0.65,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: listenSectionRef.current,
              start: 'top 80%',
              toggleActions: 'play none none none',
            },
          }
        );
      });

      // Refresh ScrollTrigger once web fonts finish loading so mobile coordinates stay exact
      if (document.fonts && document.fonts.ready) {
        document.fonts.ready.then(() => ScrollTrigger.refresh());
      }

      // Character-by-character scroll reveals on headings
      gsap.utils.toArray('.ev2-reveal-line').forEach((lineEl) => {
        const chars = lineEl.querySelectorAll('.ev2-split-char');
        gsap.fromTo(
          chars,
          { opacity: 0.14, y: 14 },
          {
            opacity: 1,
            y: 0,
            stagger: 0.02,
            duration: 0.6,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: lineEl,
              start: 'top 88%',
              end: 'top 44%',
              scrub: 0.45,
            },
          }
        );
      });

      // 3. Obsidian Black Band: Multi-speed Scattered Postcards Fly-in & Depth Parallax
      gsap.utils.toArray('.ev2-postcard').forEach((card, idx) => {
        const cfg = POSTCARDS[idx] || { fromX: 0, fromRot: 0, speedY: -30 };
        gsap.fromTo(
          card,
          { x: cfg.fromX, y: 80, rotate: cfg.fromRot, opacity: 0, scale: 0.92 },
          {
            x: 0,
            y: 0,
            opacity: 1,
            scale: 1,
            duration: 0.9,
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

      // 4. Sweeping Diagonal Photo Ribbon + Word-by-word Reading Highlight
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

      gsap.fromTo(
        '.ev2-narrative-lead .ev2-split-word',
        { opacity: 0.16, y: 8 },
        {
          opacity: 1,
          y: 0,
          stagger: 0.04,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: '.ev2-narrative-lead',
            start: 'top 86%',
            end: 'bottom 52%',
            scrub: 0.5,
          },
        }
      );

      // 5. Match Reveal Climax ("& then your phone lights up")
      const matchTl = gsap.timeline({
        scrollTrigger: {
          trigger: '.ev2-match-card-wrap',
          start: 'top 84%',
          end: 'top 28%',
          scrub: 0.6,
        },
      });

      matchTl
        .fromTo(
          '.ev2-match-phone',
          { y: 60, scale: 0.93, opacity: 0 },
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
          { scale: 0.8, opacity: 0, y: 12 },
          { scale: 1, opacity: 1, y: 0, duration: 1.2, ease: 'back.out(1.6)' },
          0.7
        )
        .fromTo(
          ['.ev2-match-quote', '.ev2-match-meta'],
          { y: 18, opacity: 0 },
          { y: 0, opacity: 1, stagger: 0.25, duration: 1.2, ease: 'power2.out' },
          0.95
        );

      // 6. Real App Device gentle float parallax
      if (appDeviceRef.current) {
        gsap.fromTo(
          appDeviceRef.current,
          { y: 36, rotate: -2 },
          {
            y: -26,
            rotate: 1.5,
            ease: 'none',
            scrollTrigger: {
              trigger: '.ev2-app-section',
              start: 'top bottom',
              end: 'bottom top',
              scrub: true,
            },
          }
        );
      }

      // 7. Closing Waitlist Band reveal
      gsap.from('.ev2-waitlist-reveal', {
        y: 36,
        opacity: 0,
        stagger: 0.12,
        duration: 0.85,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.ev2-waitlist-band',
          start: 'top 78%',
          toggleActions: 'play none none reverse',
        },
      });
    }, rootRef);

    return () => ctx.revert();
  }, []);

  const scrollToWaitlist = useCallback(() => {
    document.getElementById('ev2-waitlist')?.scrollIntoView({ behavior: 'smooth' });
    window.setTimeout(() => document.getElementById('ev2FullName')?.focus(), 550);
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleWaitlistSubmit = async (e) => {
    e.preventDefault();
    if (!formData.fullName.trim() || !formData.email.trim()) return;
    setIsSubmitting(true);

    try {
      const body = new URLSearchParams();
      body.append('entry.291116823', formData.fullName.trim());
      body.append('entry.873076073', formData.email.trim());
      body.append('entry.425314842', formData.age.trim() || 'Not provided');
      body.append('entry.244039822', formData.city.trim() || 'Not provided');
      body.append('entry.1454489149', formData.interestedIn || 'Everyone');

      await fetch(GOOGLE_FORM_URL, {
        method: 'POST',
        mode: 'no-cors',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: body.toString(),
      });
      setIsSuccess(true);
    } catch {
      setIsSuccess(true);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="ev2-root" ref={rootRef} id="ev2-top">
      <div className="ev2-grain" aria-hidden="true" />

      {/* Minimal Sticky Header */}
      <header className={`ev2-header ${scrolled ? 'is-scrolled' : ''}`}>
        <a href="#ev2-top" className="ev2-brand-logo" aria-label="Aura Dating">
          <img src="/aura/aura-dating-logo-dark.webp" alt="Aura Dating" />
        </a>

        <div className="ev2-header-actions">
          <button type="button" className="ev2-header-cta" onClick={scrollToWaitlist}>
            <span>Join Waitlist</span>
            <ArrowUpRight size={15} />
          </button>
        </div>
      </header>

      <main>
        {/* 1. Question -> Golden Paper Plane Travel Down -> Answer */}
        <div className="ev2-journey-wrap">
          <section className="ev2-question-screen">
            <div className="ev2-hero-sparkles" aria-hidden="true">
              {HERO_SPARKLES.map((dot, idx) => (
                <span
                  key={idx}
                  className="ev2-sparkle-dot"
                  style={{
                    left: dot.left,
                    top: dot.top,
                    width: `${dot.size}px`,
                    height: `${dot.size}px`,
                    '--dur': dot.dur,
                  }}
                />
              ))}
            </div>

            <div className="ev2-hero-kicker">
              <Sparkles size={12} />
              <span>Aura Dating · Launching Dec 16, 2026</span>
            </div>

            <h1 className="ev2-hero-title" aria-label={HERO_QUESTION_FULL}>
              <span className="ev2-type-ghost" aria-hidden="true">
                {HERO_QUESTION_PREFIX}
                <em>{HERO_QUESTION_EM}</em>
                {HERO_QUESTION_SUFFIX}
              </span>
              <span className="ev2-type-live" aria-hidden="true">
                {HERO_QUESTION_PREFIX.slice(0, Math.min(typedCount, HERO_QUESTION_PREFIX.length))}
                {typedCount > HERO_QUESTION_PREFIX.length && (
                  <em>
                    {HERO_QUESTION_EM.slice(
                      0,
                      Math.min(typedCount - HERO_QUESTION_PREFIX.length, HERO_QUESTION_EM.length)
                    )}
                  </em>
                )}
                {typedCount > HERO_QUESTION_PREFIX.length + HERO_QUESTION_EM.length &&
                  HERO_QUESTION_SUFFIX.slice(
                    0,
                    typedCount - HERO_QUESTION_PREFIX.length - HERO_QUESTION_EM.length
                  )}
                <span
                  className={`ev2-type-cursor ${typedCount >= HERO_QUESTION_FULL.length ? 'is-done' : ''}`}
                />
              </span>
            </h1>

            <button
              type="button"
              className="ev2-hero-scroll-cue"
              onClick={travelToAnswer}
              aria-label="Follow the paper plane to the answer"
            >
              <span>Follow down</span>
              <span className="ev2-hero-scroll-line" aria-hidden="true" />
            </button>
          </section>

          {/* Curved Flight Corridor with Travelling Golden Paper Plane */}
          <div className="ev2-flight-corridor" ref={flightCorridorRef} aria-hidden="true">
            <svg className="ev2-flight-svg" viewBox="0 0 400 420" preserveAspectRatio="none">
              <path
                className="ev2-flight-path-bg"
                d="M 200 10 C 340 95, 65 200, 295 300 C 345 322, 235 375, 200 412"
              />
              <path
                ref={flightPathRef}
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

          {/* The Answer Section */}
          <section className="ev2-answer-section" id="ev2-answer" ref={answerSectionRef}>
            <div className="ev2-container">
              <span className="ev2-answer-eyebrow">Meet Aura Dating</span>
              <h2 className="ev2-answer-title">
                Your birth chart meets everyone. You only meet <em>the ones aligned with you.</em>
              </h2>
              <p className="ev2-answer-sub">
                Before a single swipe or awkward opener, Aura reads your natal chart, decodes real synastry chemistry, and introduces you to people who match your emotional rhythm.
              </p>

              <div className="ev2-answer-pillars">
                <span className="ev2-answer-pillar">✦ Full Birth Chart Synastry</span>
                <span className="ev2-answer-pillar">✦ Miss Hearts 24/7 AI Guide</span>
                <span className="ev2-answer-pillar">✦ Intentional, High-Chemistry Matches</span>
              </div>

              <div className="ev2-hero-cta-row ev2-answer-cta-row">
                <button type="button" className="ev2-btn-primary" onClick={scrollToWaitlist}>
                  <span>Join Waitlist</span>
                  <ArrowUpRight size={16} />
                </button>

                <div className="ev2-countdown-strip" aria-label="Aura Dating Launch Countdown">
                  <span className="ev2-countdown-dot" aria-hidden="true" />
                  <span>Aura App launches in</span>
                  <strong>
                    {countdown.days}d : {countdown.hours}h : {countdown.mins}m : {countdown.secs}s
                  </strong>
                </div>
              </div>
            </div>
          </section>
        </div>

        {/* 2. Pinned "I read who you are" — Flanking Serif + Animated Miss Hearts Phone */}
        <section className="ev2-listen-section" ref={listenSectionRef}>
          <div className="ev2-container">
            <div className="ev2-listen-stage">
              <h2 className="ev2-flank-text ev2-flank-left">
                <RevealLine text="I read" />
              </h2>

              <div className="ev2-phone-shell">
                <div className="ev2-phone-screen">
                  <div>
                    <div className="ev2-phone-notch" />
                    <div className="ev2-phone-tabs" role="tablist">
                      <button
                        type="button"
                        role="tab"
                        aria-selected={phoneTab === 'misshearts'}
                        className={`ev2-phone-tab ${phoneTab === 'misshearts' ? 'is-active' : ''}`}
                        onClick={() => setPhoneTab('misshearts')}
                      >
                        Miss Hearts
                      </button>
                      <button
                        type="button"
                        role="tab"
                        aria-selected={phoneTab === 'chart'}
                        className={`ev2-phone-tab ${phoneTab === 'chart' ? 'is-active' : ''}`}
                        onClick={() => setPhoneTab('chart')}
                      >
                        Natal Chart
                      </button>
                    </div>

                    <div className="ev2-phone-mascot-row">
                      <div className="ev2-phone-mascot-orb">
                        <img
                          src={
                            mascotWink || phoneTab === 'chart'
                              ? '/assets/super_like_icon_wink.webp'
                              : '/assets/super_like_icon_normal.webp'
                          }
                          alt="Miss Hearts"
                        />
                      </div>
                      <div className="ev2-wave-bars" aria-hidden="true">
                        <span />
                        <span />
                        <span />
                        <span />
                        <span />
                        <span />
                      </div>
                    </div>

                    {phoneTab === 'misshearts' ? (
                      <div className="ev2-chat-thread">
                        <div className="ev2-chat-msg ai ev2-chat-step-1">
                          <span className="ev2-chat-label">Miss Hearts</span>
                          Tell me about the last conversation that made you completely lose track of time.
                        </div>
                        <div className="ev2-chat-msg user ev2-chat-step-2">
                          Honestly… someone who remembered a tiny detail I mentioned weeks ago, and we stayed up till 2 AM talking about everything and nothing.
                        </div>
                        <div className="ev2-chat-msg insight ev2-chat-step-3">
                          <Sparkles size={14} />
                          <span>Noted: values quiet attentiveness &amp; deep emotional rhythm.</span>
                        </div>
                      </div>
                    ) : (
                      <div className="ev2-chat-thread">
                        <div className="ev2-chat-msg ai">
                          <span className="ev2-chat-label">Your Blueprint</span>
                          Pisces Sun · Sagittarius Moon · Venus in 7th House. You crave intellectual sparks paired with quiet emotional safety.
                        </div>
                        <div className="ev2-chat-msg user">
                          Match filter active: high Moon-to-Moon resonance &amp; intentional pace.
                        </div>
                      </div>
                    )}
                  </div>

                  <div className="ev2-phone-controls">
                    <span>24/7 AI Companion</span>
                    <span className="ev2-phone-pill-mini">Listening ✦</span>
                  </div>
                </div>
              </div>

              <h2 className="ev2-flank-text ev2-flank-right">
                <RevealLine text="who you are" />
              </h2>
            </div>
          </div>
        </section>

        {/* 3. Obsidian Black Band — "I notice what profiles hide" */}
        <section className="ev2-dark-band">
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

        {/* 4. Diagonal Sweeping Ribbon — "Then I look across the sky" */}
        <section className="ev2-ribbon-section">
          <div className="ev2-container">
            <div className="ev2-ribbon-heading">
              <h2 className="ev2-section-title">
                <RevealLine text="Then I look" /> <em>across the sky.</em>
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

        {/* 5. "& then your phone lights up" — Golden Aura Match Reveal */}
        <section className="ev2-match-section">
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

        {/* 6. Real App Preview Switcher with Framer Motion Transitions */}
        <section className="ev2-app-section">
          <div className="ev2-container">
            <div className="ev2-app-grid">
              <div>
                <h2 className="ev2-section-title">
                  The longer I know you, <em>the better I know you.</em>
                </h2>

                <div className="ev2-app-pills" role="tablist">
                  {APP_SCREENS.map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      role="tab"
                      aria-selected={activeScreen.id === item.id}
                      className={`ev2-app-pill ${activeScreen.id === item.id ? 'is-active' : ''}`}
                      onClick={() => setActiveScreen(item)}
                    >
                      {item.label}
                    </button>
                  ))}
                </div>

                <AnimatePresence mode="wait">
                  <motion.p
                    key={activeScreen.id}
                    className="ev2-app-desc"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                  >
                    {activeScreen.desc}
                  </motion.p>
                </AnimatePresence>
              </div>

              <div className="ev2-app-preview-stage">
                <div className="ev2-app-device" ref={appDeviceRef}>
                  <div className="ev2-app-device-viewport">
                    <AnimatePresence mode="wait">
                      <motion.img
                        key={activeScreen.id}
                        src={activeScreen.src}
                        alt={`Aura app ${activeScreen.label}`}
                        initial={{ opacity: 0, scale: 1.04, y: 12 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.97, y: -12 }}
                        transition={{ duration: 0.36, ease: [0.22, 1, 0.36, 1] }}
                      />
                    </AnimatePresence>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 7. Obsidian Black Closing Band + Working Waitlist Form */}
        <section className="ev2-waitlist-band" id="ev2-waitlist">
          <div className="ev2-container">
            <div className="ev2-waitlist-grid">
              <div className="ev2-waitlist-reveal">
                <span className="ev2-eyebrow-gold">Early Access · Dec 16, 2026</span>
                <h2 className="ev2-waitlist-lead">
                  For people who wanted <em>someone better.</em>
                </h2>
                <p className="ev2-waitlist-copy">
                  People on Aura took the time to map their real chart and show up with intention. Reserve your spot on the waitlist to receive your early-access invite on iOS &amp; Android when we launch.
                </p>
                <div className="ev2-waitlist-badges">
                  <span className="ev2-waitlist-badge">
                    <Smartphone size={14} />
                    <span>iOS · Coming Soon</span>
                  </span>
                  <span className="ev2-waitlist-badge">
                    <Smartphone size={14} />
                    <span>Android · Coming Soon</span>
                  </span>
                </div>
              </div>

              <div className="ev2-form-card ev2-waitlist-reveal">
                {isSuccess ? (
                  <div className="ev2-success-box">
                    <div className="ev2-success-icon">
                      <Check size={22} />
                    </div>
                    <h3>You’re on the list.</h3>
                    <p>
                      We’ll send your personal early-access invite as soon as Aura opens in your city.
                    </p>
                  </div>
                ) : (
                  <form className="ev2-form" onSubmit={handleWaitlistSubmit}>
                    <div className="ev2-field">
                      <label htmlFor="ev2FullName">Full Name</label>
                      <input
                        id="ev2FullName"
                        name="fullName"
                        type="text"
                        required
                        placeholder="Your name"
                        value={formData.fullName}
                        onChange={handleChange}
                      />
                    </div>

                    <div className="ev2-field">
                      <label htmlFor="ev2Email">Email Address</label>
                      <input
                        id="ev2Email"
                        name="email"
                        type="email"
                        required
                        placeholder="you@example.com"
                        value={formData.email}
                        onChange={handleChange}
                      />
                    </div>

                    <div className="ev2-form-row">
                      <div className="ev2-field">
                        <label htmlFor="ev2Age">Age</label>
                        <input
                          id="ev2Age"
                          name="age"
                          type="number"
                          min="18"
                          max="99"
                          placeholder="24"
                          value={formData.age}
                          onChange={handleChange}
                        />
                      </div>

                      <div className="ev2-field">
                        <label htmlFor="ev2City">City</label>
                        <input
                          id="ev2City"
                          name="city"
                          type="text"
                          placeholder="Mumbai, Delhi..."
                          value={formData.city}
                          onChange={handleChange}
                        />
                      </div>
                    </div>

                    <div className="ev2-field">
                      <label htmlFor="ev2InterestedIn">Interested In</label>
                      <select
                        id="ev2InterestedIn"
                        name="interestedIn"
                        value={formData.interestedIn}
                        onChange={handleChange}
                      >
                        <option value="Everyone">Everyone</option>
                        <option value="Women">Women</option>
                        <option value="Men">Men</option>
                      </select>
                    </div>

                    <button
                      type="submit"
                      className="ev2-btn-gold"
                      disabled={isSubmitting}
                      style={{ marginTop: '8px', width: '100%' }}
                    >
                      {isSubmitting ? (
                        <>
                          <Loader2 size={16} className="animate-spin" />
                          <span>Reserving your spot…</span>
                        </>
                      ) : (
                        <>
                          <span>Request Early Access</span>
                          <ArrowUpRight size={16} />
                        </>
                      )}
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Minimal Editorial Footer */}
      <footer className="ev2-footer">
        <div className="ev2-container">
          <div className="ev2-footer-inner">
            <div className="ev2-footer-brand">
              <img src="/aura/aura-dating-logo-dark.webp" alt="Aura Dating" />
            </div>

            <div className="ev2-footer-links">
              <Link to="/">Classic View</Link>
              <Link to="/about">About</Link>
              <a
                href="https://www.instagram.com/auradating.app/"
                target="_blank"
                rel="noopener noreferrer"
              >
                Instagram
              </a>
              <Link to="/privacy">Privacy Policy</Link>
              <Link to="/terms">Terms</Link>
            </div>

            <span className="ev2-footer-copy">© 2026 Aura Dating</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
