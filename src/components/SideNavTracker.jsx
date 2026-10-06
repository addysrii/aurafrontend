import React, { useState, useEffect } from 'react';

const SECTIONS = [
  { id: 'home-intro', label: 'Intro' },
  { id: 'home-about', label: 'About' },
  { id: 'home-compatibility', label: 'Compatibility' },
  { id: 'home-process-love-darksalmon-split-left', label: 'Real Connections' },
  { id: 'home-process-darksalmon-dreamy-split-right', label: 'Intention' },
  { id: 'home-our-world', label: 'Our World' },
  { id: 'home-marquee', label: 'Zodiac' },
  { id: 'home-blog-salmon', label: 'How It Works' },
  { id: 'home-contact', label: 'Join Us' },
  { id: 'home-footer', label: 'Footer' },
];

export default function SideNavTracker() {
  const [active, setActive] = useState('home-intro');

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY + window.innerHeight * 0.35;
      for (let i = SECTIONS.length - 1; i >= 0; i--) {
        const el = document.getElementById(SECTIONS[i].id);
        if (el && y >= el.getBoundingClientRect().top + window.scrollY) {
          setActive(SECTIONS[i].id);
          break;
        }
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <nav className="index-nav" aria-label="Page sections tracker">
      {SECTIONS.map((s) => (
        <a
          key={s.id}
          href={`#${s.id}`}
          className={`index-nav-item ${active === s.id ? 'active' : ''}`}
          aria-label={s.label}
        >
          <span className="index-nav-label">{s.label}</span>
          <span className="index-nav-dot" />
        </a>
      ))}
    </nav>
  );
}
