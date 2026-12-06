import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { InstagramIcon } from '../SocialIcons';

gsap.registerPlugin(ScrollTrigger);

export default function DelmontFooter({ theme }) {
  const currentYear = new Date().getFullYear();
  const isDark = theme === 'dark';
  const wordmarkRef = useRef(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion || !wordmarkRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        wordmarkRef.current,
        { y: 64, skewY: 4, opacity: 0.25 },
        {
          y: 0,
          skewY: -3.5,
          opacity: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: wordmarkRef.current,
            start: 'top 98%',
            end: 'bottom 88%',
            scrub: 0.6,
          },
        }
      );
    });

    return () => ctx.revert();
  }, []);

  return (
    <footer className="delmont-footer">
      <div className="delmont-container">
        <div className="delmont-footer-grid">
          {/* Brand */}
          <div style={{ display: 'flex', alignItems: 'center' }}>
            <img 
              src={isDark ? "/aura/aura-dating-logo-white.webp" : "/aura/aura-dating-logo-dark.webp"} 
              alt="Aura Dating" 
              style={{ height: '42px', width: 'auto', objectFit: 'contain' }}
            />
          </div>

          {/* Navigation Links */}
          <ul className="delmont-footer-links">
            <li>
              <Link to="/about" className="delmont-footer-link">About</Link>
            </li>
            <li>
              <Link to="/privacy" className="delmont-footer-link">Privacy</Link>
            </li>
            <li>
              <Link to="/terms" className="delmont-footer-link">Terms</Link>
            </li>
            <li>
              <Link to="/refund-policy" className="delmont-footer-link">Refund Policy</Link>
            </li>
            <li>
              <Link to="/child-policy" className="delmont-footer-link">Safety & Child Policy</Link>
            </li>
          </ul>

          {/* Social Icons */}
          <div style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
            <a 
              href="https://www.instagram.com/auradating.app/" 
              target="_blank" 
              rel="noreferrer" 
              className="delmont-footer-link" 
              aria-label="Instagram"
            >
              <InstagramIcon size={20} />
            </a>
            <a 
              href="mailto:hello@auradating.co.in" 
              className="delmont-footer-link" 
              aria-label="Email"
            >
              hello@auradating.co.in
            </a>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="delmont-footer-bottom">
          <p>© {currentYear} Aura Dating — Your cosmic dating companion. All rights reserved.</p>
          <p>Dating with intention & astrological synastry.</p>
        </div>
      </div>

      {/* Monumental Kinetic Display Wordmark */}
      <div className="aura-footer-wordmark-wrap" aria-hidden="true">
        <div className="aura-footer-wordmark" ref={wordmarkRef}>
          FIND THE REAL
        </div>
      </div>
    </footer>
  );
}
