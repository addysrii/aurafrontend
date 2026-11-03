import React, { useState, useEffect } from 'react';
import DelmontNavbar from '../components/delmont/DelmontNavbar';
import DelmontHero from '../components/delmont/DelmontHero';
import DelmontAbout from '../components/delmont/DelmontAbout';
import DelmontCompatibility from '../components/delmont/DelmontCompatibility';
import DelmontEditorialGuidance from '../components/delmont/DelmontEditorialGuidance';
import DelmontHowItWorks from '../components/delmont/DelmontHowItWorks';
import DelmontAppShowcase from '../components/delmont/DelmontAppShowcase';
import DelmontRealConnections from '../components/delmont/DelmontRealConnections';
import DelmontNewEra from '../components/delmont/DelmontNewEra';
import DelmontWaitlist from '../components/delmont/DelmontWaitlist';
import DelmontCommunityJoin from '../components/delmont/DelmontCommunityJoin';
import DelmontFooter from '../components/delmont/DelmontFooter';

import '../styles/delmont-aura.css';

export default function HomePage() {
  const [theme, setTheme] = useState(() => {
    if (typeof window !== 'undefined') {
      const urlParams = new URLSearchParams(window.location.search);
      const urlTheme = urlParams.get('theme');
      if (urlTheme === 'light' || urlTheme === 'dark') {
        return urlTheme;
      }
      // Check for user-chosen theme; default to 'light'
      const savedUserTheme = localStorage.getItem('aura_user_theme');
      if (savedUserTheme === 'light' || savedUserTheme === 'dark') {
        return savedUserTheme;
      }
      return 'light';
    }
    return 'light';
  });

  useEffect(() => {
    localStorage.setItem('aura_user_theme', theme);
    localStorage.setItem('aura_theme', theme);
    if (typeof document !== 'undefined') {
      document.documentElement.setAttribute('data-theme', theme);
      document.body.setAttribute('data-theme', theme);
    }
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  const scrollToWaitlist = () => {
    const el = document.getElementById('waitlist');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
      setTimeout(() => {
        const input = document.getElementById('fullName');
        if (input) input.focus();
      }, 500);
    }
  };

  return (
    <div className="delmont-aura-shell" data-theme={theme}>
      {/* 1. Header with exact nav links from auradating.co.in & Theme Toggle */}
      <DelmontNavbar 
        onJoinClick={scrollToWaitlist} 
        theme={theme}
        toggleTheme={toggleTheme}
      />

      <main>
        {/* 2. Hero: "Find Love Written in the Stars." */}
        <DelmontHero onApplyClick={scrollToWaitlist} />

        {/* 3. About: "Why Aura — Dating, but with a deeper connection." */}
        <DelmontAbout onJoinClick={scrollToWaitlist} />

        {/* 4. Astrological Compatibility: "Your birth chart. Your compatibility. Your Aura." (7 Pillars) */}
        <DelmontCompatibility onJoinClick={scrollToWaitlist} />

        {/* 5. Editorial: "More than a match." & "Let astrology guide your dating journey." */}
        <DelmontEditorialGuidance onJoinClick={scrollToWaitlist} />

        {/* 6. How Aura Works: "Six steps to something real." */}
        <DelmontHowItWorks onStepClick={scrollToWaitlist} />

        {/* 7. Real App Screenshots Showcase: "Inside the Aura app." */}
        <DelmontAppShowcase onJoinClick={scrollToWaitlist} />

        {/* 8. Real Connections: "Meet people who match your energy." & "Dating with intention." */}
        <DelmontRealConnections onJoinClick={scrollToWaitlist} />

        {/* 8. A New Era of Dating: "Dating meets astrology." */}
        <DelmontNewEra />

        {/* 9. Waitlist: "Aura is coming soon." */}
        <DelmontWaitlist />

        {/* 10. Community: "Let's build something together." */}
        <DelmontCommunityJoin />
      </main>

      {/* 11. Minimalist Luxury Footer */}
      <DelmontFooter theme={theme} />
    </div>
  );
}
