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
  const location = useLocation();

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
    <div className="ar-shell">
      <AuraLoader />
      <ParallaxBackdrop />
      <AuraHeader
        onLoginClick={() => setLoginModalOpen(true)}
        onDownloadClick={() => scrollToSection('download')}
      />

      <main>
        <AuraHeroSection
          onDiscoverClick={() => scrollToSection('discover')}
          onCompatClick={() => scrollToSection('compatibility')}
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
