import React from 'react';

const CITIES = [
  {
    name: 'Mumbai',
    image: 'https://images.unsplash.com/photo-1570168007204-dfb528c6958f?auto=format&fit=crop&w=700&q=80',
    subtitle: 'Gateway to Cosmic Romance',
  },
  {
    name: 'Bengaluru',
    image: 'https://images.unsplash.com/photo-1596176530529-78163a4f7af2?auto=format&fit=crop&w=700&q=80',
    subtitle: 'The Creative & Tech Nexus',
  },
  {
    name: 'Delhi NCR',
    image: 'https://images.unsplash.com/photo-1587474260584-136574528ed5?auto=format&fit=crop&w=700&q=80',
    subtitle: 'Timeless Heritage & Elegance',
  },
  {
    name: 'London',
    image: 'https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?auto=format&fit=crop&w=700&q=80',
    subtitle: 'Cosmopolitan Connections',
  },
  {
    name: 'New York',
    image: 'https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?auto=format&fit=crop&w=700&q=80',
    subtitle: 'High-Energy Alignment',
  },
];

export default function DelmontGlobalCities({ onCitySelect }) {
  return (
    <section className="delmont-global delmont-section" id="cities">
      <div className="delmont-global-head">
        <h2 className="delmont-title">
          A cosmically aligned community <em>across cities</em>
        </h2>
        <p className="delmont-text">
          Aura singles span the most vibrant cultural and cosmopolitan capitals. This is not a restricted local pool — it is an intentional network of ambitious, relationship-ready singles whose lives cross borders.
        </p>
      </div>

      <div className="delmont-global-cities">
        {CITIES.map((city) => (
          <div 
            key={city.name} 
            className="delmont-global-city"
            onClick={onCitySelect}
          >
            <img 
              src={city.image} 
              alt={city.name} 
              loading="lazy" 
            />
            <div className="delmont-global-city-info">
              <span>{city.name}</span>
              <p style={{ fontSize: '0.78rem', color: 'var(--delmont-cream-dim)', margin: '4px 0 0 0' }}>
                {city.subtitle}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
