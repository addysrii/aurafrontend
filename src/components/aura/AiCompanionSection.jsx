import React, { useState, useEffect, useRef } from 'react';
import { Sparkles, MessageSquare, HeartHandshake, LayoutGrid } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const TOPICS = [
  {
    id: 'profile',
    icon: <LayoutGrid size={16} color="#A47B54" />,
    label: 'Profile Assistance',
    prompt: 'How can I make my profile prompt stand out naturally?',
    reply: 'Swap broad phrases for one specific memory — like the late-night bookshop or coastal coffee spot that still makes you smile.',
  },
  {
    id: 'starters',
    icon: <MessageSquare size={16} color="#A47B54" />,
    label: 'Conversation Starters',
    prompt: 'How can I start a good conversation with Veronica?',
    reply: 'Try something personal and thoughtful — ask about the travel memory or record in her profile, or share a playful synastry opener right from chat.',
  },
  {
    id: 'guidance',
    icon: <HeartHandshake size={16} color="#A47B54" />,
    label: 'Relationship Guidance',
    prompt: 'Where should we go for a relaxed first date?',
    reply: 'Pair an unhurried afternoon espresso with a twilight gallery walk — low pressure, warm energy, and easy conversation.',
  },
];

export default function AiCompanionSection({ onDownloadClick }) {
  const [topicIdx, setTopicIdx] = useState(1);
  const sectionRef = useRef(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from('.ar-ai-reveal', {
        y: 26,
        opacity: 0,
        duration: 0.85,
        stagger: 0.1,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 74%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const current = TOPICS[topicIdx];

  return (
    <section className="ar-ai-section" id="companion" ref={sectionRef}>
      <div className="ar-container">
        <div className="ar-ai-grid">
          {/* Left Narrative & Stacked Feature Rows */}
          <div>
            <div className="ar-eyebrow ar-ai-reveal">
              <span>Meet Miss Hearts · Aura AI</span>
            </div>

            <h2 className="ar-h2 ar-ai-reveal">
              Your Companion in the World of <em>Connections.</em>
            </h2>

            <p className="ar-lead ar-ai-reveal">
              Get calm, thoughtful support in your dating journey. Built inside the Aura mobile app, Miss Hearts helps with profile tips, conversation ideas, and relationship insights.
            </p>

            <div className="ar-ai-tabs ar-ai-reveal" role="tablist" aria-label="Miss Hearts capabilities">
              {TOPICS.map((t, idx) => (
                <button
                  key={t.id}
                  type="button"
                  role="tab"
                  aria-selected={topicIdx === idx}
                  className={`ar-ai-tab-row ${topicIdx === idx ? 'is-active' : ''}`}
                  onClick={() => setTopicIdx(idx)}
                >
                  <span className="ar-icon-box" style={{ width: '36px', height: '36px', borderRadius: '10px' }}>
                    {t.icon}
                  </span>
                  <span>{t.label}</span>
                </button>
              ))}
            </div>

            <div className="ar-ai-reveal">
              <button type="button" className="ar-btn ar-btn-wine" onClick={onDownloadClick}>
                <span>Experience Miss Hearts in the App</span>
                <Sparkles size={15} />
              </button>
            </div>
          </div>

          {/* Right Dark Glass Conversation Window */}
          <div className="ar-ai-chat-card ar-ai-reveal">
            <div className="ar-ai-chat-head">
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <div
                  style={{
                    width: '36px',
                    height: '36px',
                    borderRadius: '50%',
                    background: 'radial-gradient(circle at 35% 35%, #E8DCD4 0%, #9E4259 55%, #351C2B 100%)',
                    border: '1px solid var(--ar-gold)',
                  }}
                  aria-hidden="true"
                />
                <div>
                  <div style={{ fontWeight: 600, fontSize: '0.94rem', color: 'var(--ar-ivory)' }}>
                    Miss Hearts · Aura AI
                  </div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--ar-ivory-muted)' }}>
                    Your dating companion
                  </div>
                </div>
              </div>
              <span style={{ fontSize: '0.72rem', letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--ar-gold)' }}>
                In-App Preview
              </span>
            </div>

            <div className="ar-ai-chat-body">
              <div className="ar-bubble is-ai">How can I help you today?</div>
              <div className="ar-bubble is-user">{current.prompt}</div>
              <div className="ar-bubble is-ai">{current.reply}</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
