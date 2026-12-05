import React, { useEffect, useRef, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const LEFT_PHONE_SCREENS = [
  { src: '/aura/app_screens/real_synastry_veronica.webp', alt: 'Aura 36-Guna and Mulank synastry report' },
  { src: '/aura/app_screens/real_prompts_dual_cards.webp', alt: 'Aura profile prompt cards' },
  { src: '/aura/app_screens/real_miss_hearts_ai.webp', alt: 'Miss Hearts 24/7 AI dating helper' },
];

const RIGHT_PHONE_SCREENS = [
  { src: '/aura/app_screens/real_birthchart_signs.webp', alt: 'Aura Vedic and Western birth chart' },
  { src: '/aura/app_screens/real_chat_veronica.webp', alt: 'Aura end-to-end encrypted chat' },
  { src: '/aura/app_screens/real_rewind_filters.webp', alt: 'Aura rewind and horoscope filters' },
];

export default function AuraHeroSection({ onDiscoverClick, onWaitlistClick }) {
  const heroRef = useRef(null);
  const stageRef = useRef(null);
  const centerRef = useRef(null);

  const [leftIdx, setLeftIdx] = useState(0);
  const [rightIdx, setRightIdx] = useState(0);
  const [pausedLeft, setPausedLeft] = useState(false);
  const [pausedRight, setPausedRight] = useState(false);

  // Auto-cycle hero screenshots gently (staggered between left & right phones)
  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const leftTimer = window.setInterval(() => {
      if (!pausedLeft) setLeftIdx((i) => (i + 1) % LEFT_PHONE_SCREENS.length);
    }, 3600);

    const rightTimer = window.setInterval(() => {
      if (!pausedRight) setRightIdx((i) => (i + 1) % RIGHT_PHONE_SCREENS.length);
    }, 4300);

    return () => {
      window.clearInterval(leftTimer);
      window.clearInterval(rightTimer);
    };
  }, [pausedLeft, pausedRight]);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !heroRef.current) return;

    let removeMouse = null;
    const tiltCleanups = [];

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power4.out' } });

      // 1. Staggered headline reveal
      tl.from('.ar-hero-word-inner', {
        yPercent: 112,
        duration: 0.9,
        stagger: 0.1,
        clearProps: 'transform',
      })
        .from(
          '.ar-hero-sub-reveal',
          {
            y: 18,
            opacity: 0,
            duration: 0.75,
            stagger: 0.1,
            clearProps: 'transform,opacity',
          },
          '-=0.5'
        )
        .from(
          '.ar-k-tile',
          {
            y: 38,
            opacity: 0,
            duration: 0.95,
            stagger: 0.09,
            clearProps: 'transform,opacity',
          },
          '-=0.55'
        );

      // 2. Ambient float & theatrical 3D depth expansion on scroll
      const tiles = gsap.utils.toArray('.ar-k-tile');
      tiles.forEach((tile, i) => {
        const dir = i % 2 === 0 ? -1 : 1;

        gsap.to(tile, {
          y: dir * 10,
          duration: 3.1 + i * 0.4,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
        });

        const scrollVars =
          i === 0
            ? { xPercent: -14, yPercent: -10, rotateZ: -5, scale: 0.94 }
            : i === 1
              ? { yPercent: -12, rotateY: 12, rotateZ: -3, scale: 1.06 }
              : i === 2
                ? { yPercent: -12, rotateY: -12, rotateZ: 3, scale: 1.06 }
                : { xPercent: 14, yPercent: -10, rotateZ: 5, scale: 0.94 };

        gsap.to(tile, {
          ...scrollVars,
          ease: 'none',
          scrollTrigger: {
            trigger: heroRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        });
      });

      // 3. Inner scale parallax on hero couple photo & video
      gsap.utils.toArray('.ar-k-photo-media').forEach((media) => {
        gsap.fromTo(
          media,
          { scale: 1.09 },
          {
            scale: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: heroRef.current,
              start: 'top top',
              end: 'bottom top',
              scrub: true,
            },
          }
        );
      });

      // 4. Smooth theatrical recession of hero headline into depth
      if (centerRef.current) {
        gsap.to(centerRef.current, {
          y: -48,
          scale: 0.92,
          opacity: 0.25,
          ease: 'none',
          scrollTrigger: {
            trigger: heroRef.current,
            start: '25% top',
            end: 'bottom top',
            scrub: true,
          },
        });
      }

      // 5. Mouse drift + 3D tilt on mobile mockups (fine pointers)
      if (window.matchMedia('(pointer: fine)').matches && stageRef.current) {
        const movers = tiles.map((el, i) => ({
          depth: i === 1 || i === 2 ? 15 : 9,
          qx: gsap.quickTo(el, 'x', { duration: 0.75, ease: 'power3.out' }),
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

        gsap.utils.toArray('.ar-k-phone').forEach((phone) => {
          const sheen = phone.querySelector('.ar-k-sheen');
          const qRotX = gsap.quickTo(phone, 'rotateX', { duration: 0.35, ease: 'power3.out' });
          const qRotY = gsap.quickTo(phone, 'rotateY', { duration: 0.35, ease: 'power3.out' });
          const qScale = gsap.quickTo(phone, 'scale', { duration: 0.35, ease: 'power3.out' });

          const onPhoneMove = (ev) => {
            const rect = phone.getBoundingClientRect();
            const px = (ev.clientX - rect.left) / rect.width - 0.5;
            const py = (ev.clientY - rect.top) / rect.height - 0.5;
            qRotY(px * 15);
            qRotX(-py * 13);
            qScale(1.035);
            if (sheen) {
              sheen.style.opacity = '1';
              sheen.style.background = `radial-gradient(circle at ${(px + 0.5) * 100}% ${(py + 0.5) * 100}%, rgba(255,255,255,0.22), transparent 55%)`;
            }
          };

          const onPhoneLeave = () => {
            qRotX(0);
            qRotY(0);
            qScale(1);
            if (sheen) sheen.style.opacity = '0';
          };

          phone.addEventListener('mousemove', onPhoneMove);
          phone.addEventListener('mouseleave', onPhoneLeave);
          tiltCleanups.push(() => {
            phone.removeEventListener('mousemove', onPhoneMove);
            phone.removeEventListener('mouseleave', onPhoneLeave);
          });
        });
      }
    }, heroRef);

    return () => {
      if (removeMouse) removeMouse();
      tiltCleanups.forEach((fn) => fn());
      ctx.revert();
    };
  }, []);

  const leftScreen = LEFT_PHONE_SCREENS[leftIdx];
  const rightScreen = RIGHT_PHONE_SCREENS[rightIdx];

  return (
    <section className="ar-hero" id="top" ref={heroRef}>
      <div className="ar-container">
        <div className="ar-hero-center" ref={centerRef}>
          <h1 className="ar-hero-title">
            <span className="ar-hero-line-mask">
              <span className="ar-hero-word-inner ar-hl-flush-dark">Your Cosmic</span>
            </span>
            <br />
            <span className="ar-hero-line-mask">
              <span className="ar-hero-word-inner ar-hl-flush-dark">Dating Companion.</span>
            </span>
          </h1>
          <p className="ar-hero-sub ar-hero-sub-reveal">
            Where celestial alignment meets modern romance.
          </p>
          <div className="ar-hero-actions ar-hero-sub-reveal">
            <button
              type="button"
              className="ar-btn ar-btn-dark ar-btn-magnetic"
              onClick={onWaitlistClick}
            >
              <span>Join the Waitlist</span>
              <ArrowRight size={15} className="ar-btn-arrow" />
            </button>
            <button
              type="button"
              className="ar-btn ar-btn-outline ar-btn-magnetic"
              onClick={onDiscoverClick}
            >
              <span>Explore Aura</span>
            </button>
          </div>

          <div className="ar-hero-scroll-cue ar-hero-sub-reveal" aria-hidden="true">
            <span>Scroll</span>
            <span className="ar-hero-scroll-line" />
          </div>
        </div>

        <div className="ar-kinetic-stage" ref={stageRef}>
          <div className="ar-k-tile ar-k-photo ar-k-hide-sm">
            <video
              className="ar-k-photo-media"
              src="/aura/hero-video-park.mp4"
              poster="/aura/hero-poster.webp"
              autoPlay
              muted
              loop
              playsInline
              aria-label="Couple walking and laughing in a park"
            />
          </div>

          <div
            className="ar-k-tile ar-k-phone ar-k-phone-interactive"
            onMouseEnter={() => setPausedLeft(true)}
            onMouseLeave={() => setPausedLeft(false)}
            onClick={() => setLeftIdx((i) => (i + 1) % LEFT_PHONE_SCREENS.length)}
            role="button"
            tabIndex={0}
            aria-label="Cycle left app screenshot preview"
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                setLeftIdx((i) => (i + 1) % LEFT_PHONE_SCREENS.length);
              }
            }}
          >
            <AnimatePresence mode="wait">
              <motion.img
                key={leftScreen.src}
                src={leftScreen.src}
                alt={leftScreen.alt}
                loading="eager"
                initial={{ opacity: 0, y: 18, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -18, scale: 1.03 }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              />
            </AnimatePresence>
            <div className="ar-phone-dots" aria-hidden="true">
              {LEFT_PHONE_SCREENS.map((s, idx) => (
                <span key={s.src} className={`ar-phone-dot ${idx === leftIdx ? 'is-active' : ''}`} />
              ))}
            </div>
            <span className="ar-k-sheen" aria-hidden="true" />
          </div>

          <div
            className="ar-k-tile ar-k-phone ar-k-phone-interactive"
            onMouseEnter={() => setPausedRight(true)}
            onMouseLeave={() => setPausedRight(false)}
            onClick={() => setRightIdx((i) => (i + 1) % RIGHT_PHONE_SCREENS.length)}
            role="button"
            tabIndex={0}
            aria-label="Cycle right app screenshot preview"
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                setRightIdx((i) => (i + 1) % RIGHT_PHONE_SCREENS.length);
              }
            }}
          >
            <AnimatePresence mode="wait">
              <motion.img
                key={rightScreen.src}
                src={rightScreen.src}
                alt={rightScreen.alt}
                loading="eager"
                initial={{ opacity: 0, y: 18, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -18, scale: 1.03 }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              />
            </AnimatePresence>
            <div className="ar-phone-dots" aria-hidden="true">
              {RIGHT_PHONE_SCREENS.map((s, idx) => (
                <span key={s.src} className={`ar-phone-dot ${idx === rightIdx ? 'is-active' : ''}`} />
              ))}
            </div>
            <span className="ar-k-sheen" aria-hidden="true" />
          </div>

          <div className="ar-k-tile ar-k-photo ar-k-hide-sm">
            <img
              className="ar-k-photo-media"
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
