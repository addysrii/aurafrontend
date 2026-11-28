import React, { useState } from 'react';
import { Plus, Minus } from 'lucide-react';

const FAQ_DATA = [
  {
    category: 'About Aura',
    questions: [
      {
        q: 'What makes Aura the leading astrology dating app?',
        a: 'Aura is designed as the premier cosmic dating companion, replacing superficial swiping with genuine astrological depth. Every connection is backed by precision natal charts and synastry aspects — analyzing Sun, Moon, Venus, and Mars placements to understand real emotional rapport and chemistry before you even say hello.',
      },
      {
        q: 'Is Aura free to join?',
        a: 'Yes, downloading Aura, creating your profile, and matching with compatible singles using core astrological synastry is free. Optional premium tiers offer deeper chart breakdowns and priority features.',
      },
      {
        q: 'How does profile verification work on Aura?',
        a: 'To protect our community from bots, scammers, and catfishes, profiles undergo photo and identity verification to ensure every user you connect with is real and authentic.',
      },
    ],
  },
  {
    category: 'Astrology & Compatibility',
    questions: [
      {
        q: 'Do I need to know my exact birth time to use Aura?',
        a: 'Having your birth time provides the highest astrological precision, especially for your Rising sign (Ascendant) and exact Moon degree. However, if you don’t know your exact birth time, Aura can still accurately calculate your Sun, Venus, Mars, and Mercury positions based on your birth date and city.',
      },
      {
        q: 'Does Aura only match people with "compatible" zodiac signs?',
        a: 'No! Sun-sign compatibility is only a small piece of the puzzle. Two people with opposing or mismatched Sun signs often have extraordinary Moon or Venus-Mars connections. Aura analyzes the full multivariable synastry matrix.',
      },
      {
        q: 'Is my personal birth data kept private?',
        a: 'Yes, completely private. Your exact birth time, location, and confidential personal data are encrypted and never shown to other users. Only your calculated astrological placements and compatibility scores are displayed.',
      },
    ],
  },
  {
    category: 'Early Access & Launch',
    questions: [
      {
        q: 'When will Aura be available in my city?',
        a: 'Aura is rolling out across major cosmopolitan hubs including Mumbai, Bengaluru, Delhi NCR, London, and New York. Joining the waitlist reserves your early access spot and gives you priority entry as soon as we go live in your area.',
      },
      {
        q: 'What perks do early access members get?',
        a: 'Early waitlist members receive an exclusive founding member badge, free birth chart synastry previews, and complimentary access to select premium compatibility features.',
      },
    ],
  },
];

export default function DelmontFaqSection() {
  const [openItems, setOpenItems] = useState({});

  const toggleQuestion = (catIdx, qIdx) => {
    const key = `${catIdx}-${qIdx}`;
    setOpenItems((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <section className="delmont-faq-section delmont-section" id="faq">
      <div className="delmont-container">
        <div style={{ textAlign: 'center', maxWidth: '680px', margin: '0 auto 60px' }}>
          <h2 className="delmont-title">
            Frequently Asked <em>Questions</em>
          </h2>
          <p className="delmont-text">
            Everything you need to know about Aura, birth chart synastry, and early access.
          </p>
        </div>

        <div style={{ maxWidth: '860px', margin: '0 auto' }}>
          {FAQ_DATA.map((cat, catIdx) => (
            <div key={cat.category} className="delmont-faq-category">
              <h3 className="delmont-faq-category-title">{cat.category}</h3>
              <div className="delmont-acc">
                {cat.questions.map((item, qIdx) => {
                  const key = `${catIdx}-${qIdx}`;
                  const isOpen = !!openItems[key];
                  return (
                    <div 
                      key={item.q} 
                      className={`delmont-acc-item ${isOpen ? 'is-active' : ''}`}
                    >
                      <button
                        type="button"
                        className="delmont-acc-btn"
                        onClick={() => toggleQuestion(catIdx, qIdx)}
                        aria-expanded={isOpen}
                      >
                        <span style={{ paddingRight: '20px' }}>{item.q}</span>
                        {isOpen ? (
                          <Minus size={18} color="var(--delmont-gold)" style={{ flexShrink: 0 }} />
                        ) : (
                          <Plus size={18} color="var(--delmont-cream-muted)" style={{ flexShrink: 0 }} />
                        )}
                      </button>

                      {isOpen && (
                        <div className="delmont-acc-body">
                          <p>{item.a}</p>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
