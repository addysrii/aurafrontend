import React, { useState } from 'react';
import { useSmoothScroll } from './hooks/useSmoothScroll';
import { useFlowerReveal } from './hooks/useFlowerReveal';
import Navbar from './components/Navbar';
import HeroIntro from './components/HeroIntro';
import PromiseSection from './components/PromiseSection';
import CompatibilitySection from './components/CompatibilitySection';
import ProcessSplitSection from './components/ProcessSplitSection';
import OurWorldSection from './components/OurWorldSection';
import PressMarquee from './components/PressMarquee';
import BlogSection from './components/BlogSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import SideNavTracker from './components/SideNavTracker';
import ContactModal from './components/ContactModal';

import './App.css';

export default function App() {
  // Lenis smooth scroll synchronized with GSAP ScrollTrigger
  useSmoothScroll();
  // Botanical flower reveal intersection observer
  useFlowerReveal();

  const [waitlistOpen, setWaitlistOpen] = useState(false);
  const [selectedTopic, setSelectedTopic] = useState('');

  const handleOpenWaitlist = (topic = '') => {
    setSelectedTopic(topic);
    setWaitlistOpen(true);
  };

  return (
    <div className="davis-wrapper">
      {/* 1. Header with Aura Cosmic logo & navigation links */}
      <Navbar onJoin={() => handleOpenWaitlist('Direct Join')} />

      {/* 2. Fixed side section tracker dots */}
      <SideNavTracker />

      <main>
        {/* Section 1: Intro with Arched Video Frame, Botanicals & Headline */}
        <HeroIntro onJoin={() => handleOpenWaitlist('Hero CTA')} />

        {/* Section 2: Deeper connection promise with editorial layout & flowers */}
        <PromiseSection />

        {/* Section 3: 7 Pillars of Astrological Compatibility */}
        <CompatibilitySection onJoin={() => handleOpenWaitlist('Astrological Compatibility')} />

        {/* Section 4: 50/50 Process split with real couple photos & terracotta cards */}
        <ProcessSplitSection
          onSelectProcess={(topic) => handleOpenWaitlist(topic)}
        />

        {/* Section 5: Our World 8-tile photography & synastry gallery */}
        <OurWorldSection onJoin={() => handleOpenWaitlist('Compatibility')} />

        {/* Section 6: Infinite sliding zodiac marquee */}
        <PressMarquee />

        {/* Section 7: How It Works 4-step coral section with real couple cards */}
        <BlogSection onJoin={() => handleOpenWaitlist('How It Works')} />

        {/* Section 8: Coming Soon waitlist & Collaboration invitation */}
        <ContactSection onJoin={() => handleOpenWaitlist('Contact Section')} />
      </main>

      {/* Section 9: Celebration tower visual & full editorial footer */}
      <Footer onJoin={() => handleOpenWaitlist('Footer Waitlist')} />

      {/* Interactive Waitlist Modal */}
      <ContactModal
        isOpen={waitlistOpen}
        onClose={() => setWaitlistOpen(false)}
        defaultTopic={selectedTopic}
      />
    </div>
  );
}
