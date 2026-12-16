import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { X } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const SECTION_CUES = [
  {
    id: 'top',
    side: 'right',
    yVh: 74,
    rot: -6,
    pose: 'normal',
    darkBg: false,
    line: 'Hey, I’m Miss Hearts—your 24/7 AI dating helper!',
    nextId: 'discover',
  },
  {
    id: 'discover',
    side: 'left',
    yVh: 74,
    rot: 8,
    pose: 'normal',
    darkBg: false,
    line: 'Browse profiles with match scores & prompts.',
    nextId: 'compatibility',
  },
  {
    id: 'compatibility',
    side: 'right',
    yVh: 74,
    rot: -8,
    pose: 'wink',
    darkBg: false,
    line: 'See your birth chart, 36 Gunas & Mulank.',
    nextId: 'how-it-works',
  },
  {
    id: 'how-it-works',
    side: 'left',
    yVh: 74,
    rot: 7,
    pose: 'normal',
    darkBg: true,
    line: 'Tap me anytime for openers & date ideas!',
    nextId: 'download',
  },
  {
    id: 'download',
    side: 'right',
    yVh: 74,
    rot: -5,
    pose: 'wink',
    darkBg: false,
    line: 'We’re live on Android! Download now or join the iOS list!',
    nextId: 'top',
  },
];

export default function MissHeartsGuide() {
  const carrierRef = useRef(null);
  const floatRef = useRef(null);
  const tiltRef = useRef(null);

  const [activeCueIdx, setActiveCueIdx] = useState(0);
  const activeIdxRef = useRef(0);
  const [hovered, setHovered] = useState(false);
  const [winkBurst, setWinkBurst] = useState(false);
  const [dismissedBubble, setDismissedBubble] = useState(false);
  const [pastHeroIntro, setPastHeroIntro] = useState(() => {
    if (typeof window === 'undefined') return false;
    const threshold = window.innerWidth <= 640 ? 1240 : 1980;
    return (
      window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
      window.scrollY >= threshold
    );
  });

  // Hide corner guide until the visitor scrolls past the pinned hero scene
  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const onScroll = () => {
      const threshold = window.innerWidth <= 640 ? 1240 : 1980;
      setPastHeroIntro(window.scrollY >= threshold);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Preload wink pose for instant zero-flicker swaps
  useEffect(() => {
    const imgNormal = new Image();
    imgNormal.src = '/assets/super_like_icon_normal.webp';
    const imgWink = new Image();
    imgWink.src = '/assets/super_like_icon_wink.webp';
  }, []);

  // Occasional spontaneous wink while idle
  useEffect(() => {
    const interval = window.setInterval(() => {
      setWinkBurst(true);
      window.setTimeout(() => setWinkBurst(false), 450);
    }, 5200);
    return () => window.clearInterval(interval);
  }, []);

  // Scroll choreography across sections + velocity banking
  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!carrierRef.current) return;

    const isMobile = () => window.innerWidth < 860;

    const moveToCue = (idx) => {
      activeIdxRef.current = idx;
      setActiveCueIdx(idx);
      const cue = SECTION_CUES[idx];
      if (!carrierRef.current) return;

      const targetX = isMobile()
        ? (cue.side === 'right' ? window.innerWidth - 78 : 12)
        : (cue.side === 'right' ? window.innerWidth - 134 : 24);
      const targetY = isMobile()
        ? window.innerHeight - 86
        : Math.max(160, window.innerHeight - 144);

      if (prefersReduced) {
        gsap.set(carrierRef.current, { x: targetX, y: targetY });
        return;
      }

      gsap.to(carrierRef.current, {
        x: targetX,
        y: targetY,
        duration: isMobile() ? 0.75 : 1.05,
        ease: 'power3.out',
      });

      if (tiltRef.current) {
        gsap.to(tiltRef.current, {
          rotate: cue.rot,
          duration: 0.85,
          ease: 'back.out(1.4)',
        });
      }
    };

    // Initial placement
    const initTimer = window.setTimeout(() => moveToCue(0), 60);

    const triggers = [];
    const ctx = gsap.context(() => {
      SECTION_CUES.forEach((cue, idx) => {
        const target = document.getElementById(cue.id);
        if (!target) return;

        const st = ScrollTrigger.create({
          trigger: target,
          start: 'top 52%',
          end: 'bottom 52%',
          onEnter: () => moveToCue(idx),
          onEnterBack: () => moveToCue(idx),
        });
        triggers.push(st);
      });

      // Ambient cheerful floating bob
      if (!prefersReduced && floatRef.current) {
        gsap.to(floatRef.current, {
          y: -12,
          duration: 1.9,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
        });
      }

      // Dynamic banking/tilt tied to scroll velocity
      if (!prefersReduced && tiltRef.current) {
        const qRotate = gsap.quickTo(tiltRef.current, 'skewY', {
          duration: 0.35,
          ease: 'power2.out',
        });
        const velTrigger = ScrollTrigger.create({
          onUpdate: (self) => {
            const v = Math.max(-9, Math.min(9, self.getVelocity() / 220));
            qRotate(v);
            window.clearTimeout(tiltRef.current?._resetTimer);
            if (tiltRef.current) {
              tiltRef.current._resetTimer = window.setTimeout(() => qRotate(0), 120);
            }
          },
        });
        triggers.push(velTrigger);
      }
    });

    const onResize = () => moveToCue(activeIdxRef.current);
    window.addEventListener('resize', onResize);

    return () => {
      window.clearTimeout(initTimer);
      window.removeEventListener('resize', onResize);
      triggers.forEach((t) => t.kill());
      ctx.revert();
    };
  }, []);

  const cue = SECTION_CUES[activeCueIdx];
  const isWinking = hovered || winkBurst || cue.pose === 'wink';

  const handleMascotClick = () => {
    setWinkBurst(true);
    window.setTimeout(() => setWinkBurst(false), 600);

    if (dismissedBubble) {
      setDismissedBubble(false);
      return;
    }

    const nextEl = document.getElementById(cue.nextId);
    if (nextEl) {
      nextEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div
      ref={carrierRef}
      className={`ar-mh-carrier ${pastHeroIntro ? 'is-visible' : 'is-hidden-intro'}`}
      aria-live="polite"
      aria-hidden={!pastHeroIntro}
    >
      <div ref={floatRef} className="ar-mh-float">
        <AnimatePresence mode="wait">
          {!dismissedBubble && (
            <motion.div
              key={cue.id}
              className={`ar-mh-bubble ${cue.side === 'left' ? 'is-right-of-mascot' : 'is-left-of-mascot'} ${cue.darkBg ? 'is-on-dark' : ''}`}
              initial={{ opacity: 0, scale: 0.88, y: 6 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: -4 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            >
              <span className="ar-mh-bubble-text">{cue.line}</span>
              <button
                type="button"
                className="ar-mh-bubble-close"
                onClick={(e) => {
                  e.stopPropagation();
                  setDismissedBubble(true);
                }}
                aria-label="Hide Miss Hearts speech bubble"
              >
                <X size={11} />
              </button>
            </motion.div>
          )}
        </AnimatePresence>

        <button
          type="button"
          ref={tiltRef}
          className="ar-mh-mascot-btn"
          onClick={handleMascotClick}
          onMouseEnter={() => setHovered(true)}
          onMouseLeave={() => setHovered(false)}
          aria-label={`Miss Hearts guide: ${cue.line}. Click to continue to next section.`}
          title="Click to glide to next section"
        >
          <span className="ar-mh-sparkle s1" aria-hidden="true">✦</span>
          <span className="ar-mh-sparkle s2" aria-hidden="true">✦</span>
          <img
            src={isWinking ? '/assets/super_like_icon_wink.webp' : '/assets/super_like_icon_normal.webp'}
            alt="Miss Hearts"
            className="ar-mh-img"
            draggable="false"
          />
        </button>
      </div>
    </div>
  );
}
