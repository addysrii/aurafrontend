import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const POST_DISCOVER_FLOW = [
  // First pan through #editorial-notes (already landed at its top by DiscoverShowcaseSection)
  { id: 'editorial-notes', skipEntry: true, panDuration: 2800, holdMs: 2600 },
  { id: 'editorial-sky-ribbon', panDuration: 3200, holdMs: 2600 },
  { id: 'compatibility', panDuration: 2800, holdMs: 3000 },
  { id: 'editorial-match-reveal', panDuration: 1800, holdMs: 3000 },
  { id: 'how-it-works', panDuration: 2600, holdMs: 2800 },
  { id: 'download', panDuration: 0, holdMs: 0 },
];

/**
 * Cinematic camera zoom-in & zoom-out parallax choreography across the homepage sections,
 * plus the automatic animation-aware story flow after Inside Aura down to the Waitlist.
 */
export default function CinematicDirector() {
  const flowRef = useRef({ timerId: 0, rafId: 0, active: false });

  // Automatic story flow after Inside Aura: smoothly pans through each section so its
  // scroll-driven animations play to 100% completion, pauses cleanly, then glides to the next screen
  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return undefined;

    const cancelFlow = () => {
      const state = flowRef.current;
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

    const smoothScrollTo = (toY, duration, onComplete) => {
      const fromY = window.scrollY;
      const maxScroll = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
      const clampedTo = Math.max(0, Math.min(maxScroll, Math.round(toY)));
      if (clampedTo <= fromY + 14 || duration <= 0) {
        onComplete();
        return;
      }

      const startTime = performance.now();
      const step = (now) => {
        if (!flowRef.current.active) return;
        const t = Math.min(1, (now - startTime) / duration);
        const eased = -(Math.cos(Math.PI * t) - 1) / 2;
        window.scrollTo({
          top: Math.round(fromY + (clampedTo - fromY) * eased),
          behavior: 'instant',
        });
        ScrollTrigger.update();
        if (t < 1) {
          flowRef.current.rafId = window.requestAnimationFrame(step);
        } else {
          flowRef.current.rafId = 0;
          onComplete();
        }
      };

      flowRef.current.rafId = window.requestAnimationFrame(step);
    };

    const runStep = (idx) => {
      if (!flowRef.current.active || idx >= POST_DISCOVER_FLOW.length) {
        flowRef.current.active = false;
        return;
      }

      const cfg = POST_DISCOVER_FLOW[idx];
      const el = document.getElementById(cfg.id);
      if (!el) {
        runStep(idx + 1);
        return;
      }

      const rect = el.getBoundingClientRect();
      const elTop = rect.top + window.scrollY - 64;
      const vh = window.innerHeight;
      // End-of-section pan target so every scrubbed animation inside this section completes cleanly
      const elPanEnd = Math.max(elTop, elTop + el.offsetHeight - vh * 0.88);

      const playThroughAndHold = () => {
        if (!flowRef.current.active) return;
        // Slowly pan through the section so all its animations (postcards, ribbon, words, polaroids, steps) complete
        smoothScrollTo(elPanEnd, cfg.panDuration, () => {
          if (!flowRef.current.active) return;
          if (cfg.holdMs <= 0) {
            runStep(idx + 1);
            return;
          }
          // Hold cleanly on the completed screen before moving to the next section
          flowRef.current.timerId = window.setTimeout(() => {
            runStep(idx + 1);
          }, cfg.holdMs);
        });
      };

      if (cfg.skipEntry) {
        // Brief beat on arrival at #editorial-notes, then pan through its postcards
        flowRef.current.timerId = window.setTimeout(playThroughAndHold, 900);
      } else {
        smoothScrollTo(elTop, 1350, playThroughAndHold);
      }
    };

    const onContinueFlow = () => {
      cancelFlow();
      flowRef.current.active = true;
      runStep(0);
    };

    const onUserInterrupt = () => cancelFlow();
    const onKeyDown = (e) => {
      if (['ArrowDown', 'ArrowUp', 'PageDown', 'PageUp', 'Space', ' '].includes(e.key)) {
        cancelFlow();
      }
    };

    window.addEventListener('aura:auto-flow-continue', onContinueFlow);
    window.addEventListener('wheel', onUserInterrupt, { passive: true });
    window.addEventListener('touchstart', onUserInterrupt, { passive: true });
    window.addEventListener('pointerdown', onUserInterrupt, { passive: true });
    window.addEventListener('keydown', onKeyDown);

    return () => {
      cancelFlow();
      window.removeEventListener('aura:auto-flow-continue', onContinueFlow);
      window.removeEventListener('wheel', onUserInterrupt);
      window.removeEventListener('touchstart', onUserInterrupt);
      window.removeEventListener('pointerdown', onUserInterrupt);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, []);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || window.innerWidth <= 640) return;

    const ctx = gsap.context(() => {
      // Helper: Zoom IN smoothly as a chapter enters, then gently Zoom OUT as you leave it
      const addZoomInOut = (id, { enterScale = 0.89, exitScale = 0.92, enterY = 44 } = {}) => {
        const el = document.getElementById(id);
        if (!el) return;

        // Zoom IN on enter
        gsap.fromTo(
          el,
          { scale: enterScale, y: enterY, transformOrigin: 'center top' },
          {
            scale: 1,
            y: 0,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: el,
              start: 'top 95%',
              end: 'top 25%',
              scrub: 0.6,
            },
          }
        );

        // Zoom OUT on exit
        gsap.fromTo(
          el,
          { scale: 1, opacity: 1 },
          {
            scale: exitScale,
            opacity: 0.72,
            transformOrigin: 'center bottom',
            ease: 'power2.in',
            immediateRender: false,
            scrollTrigger: {
              trigger: el,
              start: 'bottom 70%',
              end: 'bottom 8%',
              scrub: 0.6,
            },
          }
        );
      };

      // Chapter 01 (#discover): Zoom-in on entry (keep full scale while pinned)
      const discover = document.getElementById('discover');
      if (discover) {
        gsap.fromTo(
          discover,
          { scale: 0.9, transformOrigin: 'center top' },
          {
            scale: 1,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: discover,
              start: 'top 96%',
              end: 'top 24%',
              scrub: 0.6,
            },
          }
        );
      }

      // Chapter 02 (#compatibility): Zoom IN on arrival -> Zoom OUT as you depart
      addZoomInOut('compatibility', { enterScale: 0.88, exitScale: 0.92, enterY: 48 });

      // Chapter 03 (#how-it-works): Zoom IN on arrival -> Zoom OUT on exit + falling step settle
      addZoomInOut('how-it-works', { enterScale: 0.9, exitScale: 0.93, enterY: 40 });
      const how = document.getElementById('how-it-works');
      if (how) {
        const pills = how.querySelectorAll('.ar-orbit-pill');
        if (pills.length) {
          gsap.fromTo(
            pills,
            { y: -52, rotate: (i) => (i % 2 === 0 ? -4 : 4), scale: 0.92 },
            {
              y: 0,
              rotate: 0,
              scale: 1,
              stagger: 0.14,
              ease: 'power3.out',
              scrollTrigger: {
                trigger: how,
                start: 'top 82%',
                end: 'top 24%',
                scrub: 0.65,
              },
            }
          );
        }
      }

      // Chapter 04 (#download): Final cinematic lens zoom-in into Early Access Waitlist
      const download = document.getElementById('download');
      if (download) {
        gsap.fromTo(
          download,
          { scale: 0.89, y: 52, transformOrigin: 'center top' },
          {
            scale: 1,
            y: 0,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: download,
              start: 'top 94%',
              end: 'top 28%',
              scrub: 0.65,
            },
          }
        );
      }
    });

    return () => ctx.revert();
  }, []);

  return null;
}
