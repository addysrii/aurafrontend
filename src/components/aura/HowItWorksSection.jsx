import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const STEPS = [
  { num: '01', title: 'Create Your Aura', short: 'Add birth details, photos & prompts.' },
  { num: '02', title: 'Discover Matches', short: 'See match scores & prompt answers.' },
  { num: '03', title: 'Explore Synastry', short: 'Compare charts, 36 Gunas & Mulank.' },
  { num: '04', title: 'Chat Privately', short: 'Ask Miss Hearts or start a conversation.' },
];

export default function HowItWorksSection() {
  const sectionRef = useRef(null);
  const pathRef = useRef(null);
  const leftPhotoRef = useRef(null);
  const rightPhotoRef = useRef(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      if (pathRef.current) {
        const len = pathRef.current.getTotalLength();
        gsap.set(pathRef.current, { strokeDasharray: len, strokeDashoffset: len });
        gsap.to(pathRef.current, {
          strokeDashoffset: 0,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 78%',
            end: 'bottom 28%',
            scrub: 0.7,
          },
        });
      }

      gsap.from('.ar-orbit-pill', {
        y: 26,
        opacity: 0,
        duration: 0.75,
        stagger: 0.1,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: '.ar-steps-orbit',
          start: 'top 80%',
          once: true,
        },
      });

      if (leftPhotoRef.current) {
        gsap.fromTo(
          leftPhotoRef.current,
          { y: 36 },
          {
            y: -36,
            ease: 'none',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top bottom',
              end: 'bottom top',
              scrub: true,
            },
          }
        );
      }

      if (rightPhotoRef.current) {
        gsap.fromTo(
          rightPhotoRef.current,
          { y: -36 },
          {
            y: 36,
            ease: 'none',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top bottom',
              end: 'bottom top',
              scrub: true,
            },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section className="ar-constellation-band" id="how-it-works" ref={sectionRef}>
      <svg
        className="ar-constellation-svg"
        viewBox="0 0 1440 700"
        fill="none"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path
          ref={pathRef}
          d="M-40 160 L210 250 L440 170 L680 340 L940 230 L1180 410 L1480 310"
          stroke="rgba(203, 176, 130, 0.35)"
          strokeWidth="1.5"
        />
      </svg>

      <div className="ar-container ar-constellation-inner">
        <div className="ar-constellation-head">
          <h2 className="ar-h2 ar-h2-light">How Aura works.</h2>
        </div>

        <div className="ar-steps-orbit">
          {STEPS.map((step) => (
            <article className="ar-orbit-pill" key={step.num}>
              <div className="ar-orbit-num">{step.num}</div>
              <h3 className="ar-orbit-title">{step.title}</h3>
              <p className="ar-orbit-short">{step.short}</p>
            </article>
          ))}
        </div>

        <div className="ar-constellation-photos">
          <div className="ar-c-photo" ref={leftPhotoRef}>
            <img
              src="/aura/real-1.webp"
              alt="Couple laughing over morning coffee"
              loading="lazy"
            />
          </div>
          <div className="ar-c-photo" ref={rightPhotoRef}>
            <img
              src="/aura/real-2.webp"
              alt="Couple walking together in sunlight"
              loading="lazy"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
