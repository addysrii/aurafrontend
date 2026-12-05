import React, { useEffect, useRef } from 'react';
import { ArrowRight } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { PLAY_STORE_URL } from './DownloadAuraSection';

gsap.registerPlugin(ScrollTrigger);

const HEADLINE_WORDS = ['Your', 'Cosmic', 'Dating', 'Companion.'];

export default function AuraHeroSection({ onDiscoverClick }) {
  const heroRef = useRef(null);
  const stageRef = useRef(null);
  const centerRef = useRef(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !heroRef.current) return;

    let removeMouse = null;
    const tiltCleanups = [];

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power4.out' } });

      // 1. Staggered headline word reveal
      tl.from('.ar-hero-word-inner', {
        yPercent: 112,
        duration: 0.9,
        stagger: 0.08,
        clearProps: 'transform',
      }).from(
        '.ar-hero-sub-reveal',
        {
          y: 18,
          opacity: 0,
          duration: 0.75,
          stagger: 0.1,
          clearProps: 'transform,opacity',
        },
        '-=0.5'
      ).from(
        '.ar-k-tile',
        {
          y: 34,
          opacity: 0,
          duration: 0.9,
          stagger: 0.09,
          clearProps: 'transform,opacity',
        },
        '-=0.55'
      );

      // 2. Gentle ambient float & opposite scroll parallax on tiles
      const tiles = gsap.utils.toArray('.ar-k-tile');
      tiles.forEach((tile, i) => {
        const dir = i % 2 === 0 ? -1 : 1;

        gsap.to(tile, {
          y: dir * 9,
          duration: 3.1 + i * 0.4,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
        });

        gsap.to(tile, {
          yPercent: dir * 9,
          ease: 'none',
          scrollTrigger: {
            trigger: heroRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        });
      });

      // 3. Subtle inner scale/parallax on hero couple photo & video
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

      // 4. Smooth scroll transition out into next section
      if (centerRef.current) {
        gsap.to(centerRef.current, {
          y: -26,
          opacity: 0.35,
          ease: 'none',
          scrollTrigger: {
            trigger: heroRef.current,
            start: '35% top',
            end: 'bottom top',
            scrub: true,
          },
        });
      }

      // 5. Subtle mouse drift + 3D tilt on mobile mockups (fine pointers)
      if (window.matchMedia('(pointer: fine)').matches && stageRef.current) {
        const movers = tiles.map((el, i) => ({
          depth: i === 1 || i === 2 ? 14 : 9,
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

        // 3D pointer tilt on the floating mobile mockups
        gsap.utils.toArray('.ar-k-phone').forEach((phone) => {
          const sheen = phone.querySelector('.ar-k-sheen');
          const qRotX = gsap.quickTo(phone, 'rotateX', { duration: 0.35, ease: 'power3.out' });
          const qRotY = gsap.quickTo(phone, 'rotateY', { duration: 0.35, ease: 'power3.out' });
          const qScale = gsap.quickTo(phone, 'scale', { duration: 0.35, ease: 'power3.out' });

          const onPhoneMove = (ev) => {
            const rect = phone.getBoundingClientRect();
            const px = (ev.clientX - rect.left) / rect.width - 0.5;
            const py = (ev.clientY - rect.top) / rect.height - 0.5;
            qRotY(px * 14);
            qRotX(-py * 12);
            qScale(1.03);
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

  return (
    <section className="ar-hero" id="top" ref={heroRef}>
      <div className="ar-container">
        <div className="ar-hero-center" ref={centerRef}>
          <h1 className="ar-hero-title">
            {HEADLINE_WORDS.map((word, idx) => (
              <React.Fragment key={word}>
                <span className="ar-hero-word-mask">
                  <span className="ar-hero-word-inner">{word}</span>
                </span>
                {idx === 1 ? <br /> : idx < HEADLINE_WORDS.length - 1 ? ' ' : null}
              </React.Fragment>
            ))}
          </h1>
          <p className="ar-hero-sub ar-hero-sub-reveal">
            Where celestial alignment meets modern romance.
          </p>
          <div className="ar-hero-actions ar-hero-sub-reveal">
            <a
              href={PLAY_STORE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="ar-btn ar-btn-dark ar-btn-magnetic"
            >
              <span>Download on Google Play</span>
              <ArrowRight size={15} className="ar-btn-arrow" />
            </a>
            <button
              type="button"
              className="ar-btn ar-btn-outline ar-btn-magnetic"
              onClick={onDiscoverClick}
            >
              <span>Explore Aura</span>
            </button>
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

          <div className="ar-k-tile ar-k-phone">
            <img
              src="/aura/app_screens/real_synastry_veronica.webp"
              alt="Aura 36-Guna and Mulank synastry report"
              loading="eager"
            />
            <span className="ar-k-sheen" aria-hidden="true" />
          </div>

          <div className="ar-k-tile ar-k-phone">
            <img
              src="/aura/app_screens/real_birthchart_signs.webp"
              alt="Aura Vedic and Western birth chart"
              loading="eager"
            />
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
