import React, { useCallback, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import AuraHeader from '../components/aura/AuraHeader';
import AuraHeroSection from '../components/aura/AuraHeroSection';
import DiscoverShowcaseSection from '../components/aura/DiscoverShowcaseSection';
import CompatibilitySection from '../components/aura/CompatibilitySection';
import HowItWorksSection from '../components/aura/HowItWorksSection';
import DownloadAuraSection from '../components/aura/DownloadAuraSection';
import AuraFooter from '../components/aura/AuraFooter';
import MissHeartsGuide from '../components/aura/MissHeartsGuide';
import ParallaxBackdrop from '../components/aura/ParallaxBackdrop';
import CinematicDirector from '../components/aura/CinematicDirector';
import {
  EditorialTypewriterQuestionBand,
  EditorialProfilesAndSkyBand,
  EditorialMatchRevealBand,
} from '../components/aura/EditorialStoryBands';

import '../styles/aura-redesign.css';

/**
 * Short-form Aura homepage.
 * Five focused sections: Hero, Discover, Compatibility, How it works, Download.
 * Login, waitlist, Play Store, legal routes and footer remain intact.
 */
export default function HomePage() {
  const theme = 'light';
  const location = useLocation();

  useEffect(() => {
    document.documentElement.setAttribute('data-ar-theme', theme);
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
      <ParallaxBackdrop />
      <AuraHeader
        theme={theme}
        onDownloadClick={handleGoToWaitlist}
      />

      <main>
        <AuraHeroSection
          onDiscoverClick={() => scrollToSection('discover')}
          onCompatClick={() => scrollToSection('compatibility')}
          onWaitlistClick={handleGoToWaitlist}
        />

        {/* Scroll-triggered Editorial Typewriter Question before Inside Aura */}
        <EditorialTypewriterQuestionBand />

        <DiscoverShowcaseSection />

        {/* Merged V2 Editorial Storytelling: Obsidian Postcards + Sweeping Sky Ribbon */}
        <EditorialProfilesAndSkyBand />

        <CompatibilitySection />

        {/* Merged V2 Match Reveal Climax: "& then your phone lights up" */}
        <EditorialMatchRevealBand />

        <HowItWorksSection />

        <DownloadAuraSection />
      </main>

      <AuraFooter />

      <CinematicDirector />
      <MissHeartsGuide />
    </div>
  );
}
