import React from 'react';
import { BOTANICALS } from '../constants/botanicals';

const STEPS = [
  {
    num: '01',
    title: 'Create Your Aura',
    excerpt: 'Build your profile and share the birth details and personality traits that make you, you.',
    image: '/aura/app_screens/screen-1-welcome.png',
  },
  {
    num: '02',
    title: 'Discover Compatibility',
    excerpt: 'Aura uses astrological insights to help you explore potential compatibility on a deeper level.',
    image: '/aura/app_screens/screen-2-birthchart.png',
  },
  {
    num: '03',
    title: 'Find Your Connection',
    excerpt: 'Explore profiles and discover people who truly align with your energy and relationship values.',
    image: '/aura/app_screens/screen-3-discovery.png',
  },
  {
    num: '04',
    title: 'Start Something Real',
    excerpt: 'Connect, chat, and see where the chemistry takes you. Swipe with curiosity, love with Aura.',
    image: '/aura/app_screens/screen-4-chat.png',
  },
];

export default function BlogSection({ onJoin }) {
  return (
    <section id="home-blog-salmon" className="page-section">
      <div className="page-content">
        <div className="flowers-box">
          <img
            id="home-s6-left-1"
            className="about-flowers left"
            alt=""
            src={BOTANICALS.weddingTulip}
          />
          <img
            id="home-s6-right-1"
            className="about-flowers right"
            alt=""
            src={BOTANICALS.lilyFlower}
          />
          <img
            id="home-s6-left-2"
            className="about-flowers left"
            alt=""
            src={BOTANICALS.petals}
          />
        </div>

        <div className="blog-head">
          <h4>How It Works</h4>
          <h3><em>Four steps to something real .</em></h3>
          <p style={{ color: '#F9F7ED', marginTop: 16, fontSize: 20 }}>
            Your story starts with a match. Where it goes is up to you.
          </p>
        </div>

        <div className="blog-grid">
          {STEPS.map((step) => (
            <article key={step.num} className="blog-card" onClick={onJoin}>
              {/* iPhone 16 Device Frame */}
              <div className="iphone-16-case">
                {/* Physical Hardware Buttons */}
                <div className="iphone-btn btn-action" />
                <div className="iphone-btn btn-vol-up" />
                <div className="iphone-btn btn-vol-down" />
                <div className="iphone-btn btn-power" />
                <div className="iphone-btn btn-camera" />

                {/* iPhone Chassis Body */}
                <div className="iphone-16-body">
                  {/* Speaker Ear Slit */}
                  <div className="iphone-speaker" />

                  {/* Super Retina OLED Screen */}
                  <div className="iphone-16-screen">
                    {/* Dynamic Island */}
                    <div className="dynamic-island">
                      <div className="island-lens" />
                    </div>

                    <img src={step.image} alt={step.title} loading="lazy" />

                    {/* Glass Reflection Glare */}
                    <div className="screen-glare" />
                  </div>
                </div>
              </div>

              <div className="step-num">{step.num}</div>
              <h3 className="title"><em>{step.title}</em></h3>
              <p className="excerpt">{step.excerpt}</p>
            </article>
          ))}
        </div>

        <div className="blog-foot">
          <button className="btn-outline light" onClick={onJoin}>
            Ready for more? Join the Waitlist
          </button>
        </div>
      </div>
    </section>
  );
}
