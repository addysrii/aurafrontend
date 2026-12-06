import React from 'react';
import { Routes, Route } from 'react-router-dom';
import { Analytics } from '@vercel/analytics/react';
import { useSmoothScroll } from './hooks/useSmoothScroll';
import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import PrivacyPage from './pages/PrivacyPage';
import TermsPage from './pages/TermsPage';
import RefundPolicyPage from './pages/RefundPolicyPage';
import ChildPolicyPage from './pages/ChildPolicyPage';

import './App.css';

export default function App() {
  // Lenis smooth scroll synchronized with GSAP ScrollTrigger
  useSmoothScroll();

  return (
    <>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/privacy" element={<PrivacyPage />} />
        <Route path="/terms" element={<TermsPage />} />
        <Route path="/refund-policy" element={<RefundPolicyPage />} />
        <Route path="/child-policy" element={<ChildPolicyPage />} />
        {/* Fallback */}
        <Route path="*" element={<HomePage />} />
      </Routes>
      <Analytics />
    </>
  );
}
