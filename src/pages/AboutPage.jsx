import React from 'react';
import SubpageLayout from '../components/SubpageLayout';

const TOC = [
  { id: 'who-we-are', label: '1. Who we are' },
  { id: 'why-aura', label: '2. Why Aura exists' },
  { id: 'compatibility', label: '3. What we explore' },
  { id: 'how-it-works', label: '4. How Aura works' },
  { id: 'values', label: '5. Dating with intention' },
  { id: 'join', label: '6. Build with us' },
];

export default function AboutPage() {
  return (
    <SubpageLayout
      title="Where astrology meets attraction."
      eyebrow="About · Aura Dating"
      subtitle="Aura Dating is your cosmic dating companion — a new way to date that looks past the surface and explores how two people may actually align."
      badges={['Made in India', 'Astrology + AI', 'Live on Android · App Store Soon']}
      toc={TOC}
    >
      {/* Section 1 */}
      <section id="who-we-are" className="subpage-section">
        <div className="subpage-section-header">
          <span className="subpage-section-num">1</span>
          <span className="subpage-section-tag">Section 1</span>
        </div>
        <h2>Find love written in the stars.</h2>
        <div className="subpage-prose">
          <p>
            Aura Dating brings astrology and modern dating together. Instead of relying only on photos, interests and swipes, Aura helps you explore connections through astrological compatibility — so you can discover people who may truly align with your energy, personality and relationship style.
          </p>
          <p>
            Because sometimes, the right connection is more than a coincidence.
          </p>
        </div>
      </section>

      {/* Section 2 */}
      <section id="why-aura" className="subpage-section">
        <div className="subpage-section-header">
          <span className="subpage-section-num">2</span>
          <span className="subpage-section-tag">Section 2</span>
        </div>
        <h2>Dating, but with a deeper connection.</h2>
        <div className="subpage-prose">
          <p>
            Modern dating can feel overwhelming. Endless profiles, endless swipes, and very little clarity. Aura takes a different approach.
          </p>
          <p>
            By bringing astrology into the dating experience, Aura helps you understand potential compatibility on a deeper level — how your personalities, energies and astrological traits may complement each other before you take the next step.
          </p>
          <div className="subpage-callout">
            <h3>Less guessing. More understanding.</h3>
            <p>
              A match is easy. A meaningful connection is different. Aura is designed for people who want to go beyond surface-level dating.
            </p>
          </div>
        </div>
      </section>

      {/* Section 3 */}
      <section id="compatibility" className="subpage-section">
        <div className="subpage-section-header">
          <span className="subpage-section-num">3</span>
          <span className="subpage-section-tag">Section 3</span>
        </div>
        <h2>Your birth chart. Your compatibility. Your Aura.</h2>
        <div className="subpage-prose">
          <p>
            Your birth details can reveal more than just your zodiac sign. Aura uses astrological insights to help you explore aspects of compatibility such as:
          </p>
          <ul className="subpage-checklist">
            <li><strong>Love &amp; relationship compatibility</strong> — Venus placements, emotional resonance, and romantic values.</li>
            <li><strong>Personality &amp; communication</strong> — Mercury cadence and intellectual compatibility.</li>
            <li><strong>Chemistry &amp; attraction</strong> — Mars energy, magnetic spark, and physical pull.</li>
            <li><strong>Emotional compatibility</strong> — Moon sign harmony, vulnerability comfort, and empathy.</li>
            <li><strong>Energy &amp; connection</strong> — Holistic vibrational and auric alignment.</li>
            <li><strong>Communication styles</strong> — Natural dialogue cadence and peaceful conflict navigation.</li>
            <li><strong>Long-term relationship potential</strong> — Astrological synastry and enduring life vision.</li>
          </ul>
        </div>
      </section>

      {/* Section 4 */}
      <section id="how-it-works" className="subpage-section">
        <div className="subpage-section-header">
          <span className="subpage-section-num">4</span>
          <span className="subpage-section-tag">Section 4</span>
        </div>
        <h2>Four steps to something real.</h2>
        <div className="subpage-prose">
          <ul className="subpage-checklist">
            <li><strong>01 — Create your Aura.</strong> Build your profile and share the details that make you, you.</li>
            <li><strong>02 — Discover your compatibility.</strong> Aura uses astrological insights to help you understand potential compatibility with other users.</li>
            <li><strong>03 — Find your connection.</strong> Explore profiles and discover people who may align with your energy and relationship preferences.</li>
            <li><strong>04 — Start something real.</strong> Connect, chat, and see where the chemistry takes you.</li>
          </ul>
          <p style={{ marginTop: 24, fontStyle: 'italic', color: 'var(--delmont-gold)' }}>
            Your story starts with a match. Where it goes is up to you.
          </p>
        </div>
      </section>

      {/* Section 5 */}
      <section id="values" className="subpage-section">
        <div className="subpage-section-header">
          <span className="subpage-section-num">5</span>
          <span className="subpage-section-tag">Section 5</span>
        </div>
        <h2>We believe dating should mean something.</h2>
        <div className="subpage-prose">
          <p>
            Dating shouldn’t be about collecting matches. It should be about finding the right people to connect with. Aura is built around the idea that compatibility can be explored from more than one perspective — your interests, your personality, your values, and even the stars.
          </p>
          <p>
            Finding someone is easy. Finding someone who truly connects with you is what matters.
          </p>
        </div>
      </section>

      {/* Section 6 */}
      <section id="join" className="subpage-section">
        <div className="subpage-section-header">
          <span className="subpage-section-num">6</span>
          <span className="subpage-section-tag">Section 6</span>
        </div>
        <h2>Let’s build something together.</h2>
        <div className="subpage-prose">
          <p>
            Aura is being built with people, not just for people. Whether you’re interested in collaborating, partnering with us, working with our team, or simply have an idea that could make Aura better — we’d love to hear from you.
          </p>
          <div className="subpage-contact-card">
            <span className="card-tag">Email us directly</span>
            <a href="mailto:hello@auradating.co.in" className="card-link">
              hello@auradating.co.in
            </a>
          </div>
        </div>
      </section>
    </SubpageLayout>
  );
}
