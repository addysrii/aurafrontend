import React, { useState, useCallback, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import AuraHeader from '../components/aura/AuraHeader';
import AuraHeroSection from '../components/aura/AuraHeroSection';
import DiscoverShowcaseSection from '../components/aura/DiscoverShowcaseSection';
import CompatibilitySection from '../components/aura/CompatibilitySection';
import HowItWorksSection from '../components/aura/HowItWorksSection';
import DownloadAuraSection from '../components/aura/DownloadAuraSection';
import AuraFooter from '../components/aura/AuraFooter';
import MemberAccessModal from '../components/aura/MemberAccessModal';
import MissHeartsGuide from '../components/aura/MissHeartsGuide';
import ParallaxBackdrop from '../components/aura/ParallaxBackdrop';
import AuraLoader from '../components/aura/AuraLoader';

import '../styles/aura-redesign.css';

/**
 * Short-form Aura homepage.
 * Five focused sections: Hero, Discover, Compatibility, How it works, Download.
 * Login, waitlist, Play Store, legal routes and footer remain intact.
 */
export default function HomePage() {
  const [loginModalOpen, setLoginModalOpen] = useState(false);
  const [theme, setTheme] = useState(() => {
    if (typeof window === 'undefined') return 'light';
    const params = new URLSearchParams(window.location.search);
    const paramTheme = params.get('theme');
    if (paramTheme === 'dark' || paramTheme === 'light') return paramTheme;
    const saved = window.localStorage.getItem('aura-theme');
    return saved === 'dark' ? 'dark' : 'light';
  });
  const location = useLocation();

  useEffect(() => {
    document.documentElement.setAttribute('data-ar-theme', theme);
    try {
      window.localStorage.setItem('aura-theme', theme);
    } catch {
      // ignore storage errors
    }
  }, [theme]);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  }, []);

  useEffect(() => {
    if (!location.hash) return;
    const targetId = location.hash.replace('#', '');
    const timeout = window.setTimeout(() => {
      document.getElementById(targetId)?.scrollIntoView({ behavior: 'smooth' });
    }, 120);
    return () => window.clearTimeout(timeout);
  }, [location.hash]);

  const scrollToSection = useCallback((id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  }, []);

  const handleGoToWaitlist = useCallback(() => {
    const target = document.getElementById('waitlist') || document.getElementById('download');
    target?.scrollIntoView({ behavior: 'smooth' });
    window.setTimeout(() => document.getElementById('fullName')?.focus(), 500);
  }, []);

  return (
    <div className="ar-shell" data-ar-theme={theme}>
      <AuraLoader theme={theme} />
      <ParallaxBackdrop />
      <AuraHeader
        theme={theme}
        onToggleTheme={toggleTheme}
        onLoginClick={() => setLoginModalOpen(true)}
        onDownloadClick={handleGoToWaitlist}
      />

      <main>
        <AuraHeroSection
          onDiscoverClick={() => scrollToSection('discover')}
          onCompatClick={() => scrollToSection('compatibility')}
          onWaitlistClick={handleGoToWaitlist}
        />
        <DiscoverShowcaseSection />
        <CompatibilitySection />
        <HowItWorksSection />
        <DownloadAuraSection />
      </main>

      <AuraFooter />

      <MissHeartsGuide />

      <MemberAccessModal
        isOpen={loginModalOpen}
        onClose={() => setLoginModalOpen(false)}
        onGoToWaitlist={handleGoToWaitlist}
      />
    </div>
  );
}
