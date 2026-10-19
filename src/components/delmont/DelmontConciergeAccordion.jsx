import React, { useState } from 'react';
import { Plus, Minus } from 'lucide-react';

const COMPATIBILITY_DIMENSIONS = [
  {
    id: 1,
    title: 'Love & Relationship Harmony (Venus Synastry)',
    body: 'Venus governs romance, affection, and values. Aura calculates the exact aspects between your Venus and prospective partners to uncover natural emotional warmth and long-term romantic chemistry.',
  },
  {
    id: 2,
    title: 'Chemistry & Attraction (Mars & Ascendant)',
    body: 'Mars and the Ascendant dictate visceral magnetism, passion, and personal energy. We analyze these positions to highlight sparks of instant physical attraction and unspoken dynamic rapport.',
  },
  {
    id: 3,
    title: 'Emotional Safety & Comfort (Moon Signs)',
    body: 'Your Moon sign reveals how you process feelings and seek comfort. By analyzing Moon-to-Moon and Moon-to-Sun connections, Aura predicts genuine emotional safety and mutual empathy.',
  },
  {
    id: 4,
    title: 'Communication & Wit (Mercury Alignment)',
    body: 'Mercury rules conversational rhythm, humor, and mental synergy. When Mercury aspects align, conversations flow effortlessly without dry pauses or forced small talk.',
  },
  {
    id: 5,
    title: 'Long-Term Alignment & Trust (Jupiter & Saturn)',
    body: 'Saturn represents commitment and loyalty, while Jupiter brings shared growth and joy. This dimension evaluates whether your life trajectories and core philosophies align for the long haul.',
  },
];

export default function DelmontConciergeAccordion() {
  const [activeId, setActiveId] = useState(1);

  const toggleItem = (id) => {
    setActiveId(activeId === id ? null : id);
  };

  return (
    <section className="delmont-match delmont-section" id="compatibility">
      <div className="delmont-split">
        {/* Left Column: Info & Accordion */}
        <div className="delmont-split-info">
          <h2 className="delmont-title">
            Five dimensions of compatibility:<br />
            <em>The astrology behind the spark</em>
          </h2>

          <div className="delmont-text">
            <p>
              Compatibility isn't just about matching zodiac signs. Aura maps the complete astronomical synastry between your natal chart and potential matches across five key dimensions of connection.
            </p>
          </div>

          <div className="delmont-acc">
            {COMPATIBILITY_DIMENSIONS.map((item) => {
              const isOpen = activeId === item.id;
              return (
                <div 
                  key={item.id} 
                  className={`delmont-acc-item ${isOpen ? 'is-active' : ''}`}
                >
                  <button
                    type="button"
                    className="delmont-acc-btn"
                    onClick={() => toggleItem(item.id)}
                    aria-expanded={isOpen}
                  >
                    <div>
                      <small>0{item.id}</small>
                      <span>{item.title}</span>
                    </div>
                    {isOpen ? (
                      <Minus size={18} color="var(--delmont-gold)" />
                    ) : (
                      <Plus size={18} color="var(--delmont-cream-muted)" />
                    )}
                  </button>

                  {isOpen && (
                    <div className="delmont-acc-body">
                      <p>{item.body}</p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Right Column: Editorial Portrait Media */}
        <div className="delmont-petals-media">
          <img 
            src="/aura/why-choose-couple.jpg" 
            alt="Couple sharing a deeply compatible moment" 
            loading="lazy"
            style={{ height: '560px' }}
          />
        </div>
      </div>
    </section>
  );
}
