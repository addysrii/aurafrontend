import React, { useState } from 'react';
import { Utensils, ShoppingBag, ArrowRightLeft, Plane, Car, ShoppingCart } from 'lucide-react';

const CATEGORIES = [
  { id: 'food', name: 'Food & Dining', color: '#FF9400', icon: <Utensils size={18} color="#FF9400" /> },
  { id: 'groceries', name: 'Groceries', color: '#00A92A', icon: <ShoppingCart size={18} color="#00A92A" /> },
  { id: 'transfers', name: 'Transfers', color: '#59CB00', icon: <ArrowRightLeft size={18} color="#59CB00" /> },
  { id: 'shopping', name: 'Shopping', color: '#F4789F', icon: <ShoppingBag size={18} color="#F4789F" /> },
  { id: 'travel', name: 'Travel', color: '#4E90E1', icon: <Plane size={18} color="#4E90E1" /> },
  { id: 'transport', name: 'Transport', color: '#8972DE', icon: <Car size={18} color="#8972DE" /> },
];

export default function SliceKnowWhereMoneyGoes() {
  const [selectedCat, setSelectedCat] = useState(CATEGORIES[0]);

  return (
    <section id="know-where-your-money-goes" className="slice-exact-categories-section">
      <div className="slice-categories-container">
        {/* Title Block */}
        <div className="slice-categories-header">
          <h2 className="slice-categories-title font-bricolage">
            Know where your<br />money goes
          </h2>
          <p className="slice-categories-sub font-lato">
            See exactly where your money flows, spot trends, and make informed decisions.
          </p>
        </div>

        {/* Categories Bar / Orbit */}
        <div className="slice-orbit-pills-belt">
          {CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              type="button"
              className={`slice-pill-category-btn ${selectedCat.id === cat.id ? 'active' : ''}`}
              onClick={() => setSelectedCat(cat)}
            >
              <div className="cat-icon-wrap">{cat.icon}</div>
              <span className="cat-name-text font-rubik">{cat.name}</span>
            </button>
          ))}
        </div>

        {/* 3 Showcase Cards Row (Authentic Slice Layout) */}
        <div className="slice-insights-cards-trio">
          {/* Card 1: Automatic Categorization */}
          <div className="slice-insight-card-item">
            <div className="slice-insight-img-wrapper">
              <img 
                src="https://res.cloudinary.com/slicepay/image/upload/f_auto,c_limit,w_1920,q_auto/v1771316408/website/slice-bank/desktop-card-automatic-categorization.webp" 
                alt="Automatic categorization" 
                className="slice-insight-card-image"
              />
              <div className="slice-cat-badge-floating">
                {selectedCat.icon}
                <span className="font-rubik">{selectedCat.name}</span>
              </div>
            </div>
            <div className="slice-insight-caption">
              <h3 className="font-bricolage">Automatic categorization</h3>
              <p className="font-lato">Every spend is instantly organized into clear categories without any manual tagging.</p>
            </div>
          </div>

          {/* Card 2: Monthly Patterns */}
          <div className="slice-insight-card-item">
            <div className="slice-insight-img-wrapper">
              <img 
                src="https://res.cloudinary.com/slicepay/image/upload/f_auto,c_limit,w_1920,q_auto/v1771316409/website/slice-bank/desktop-card-monthly-patterns.webp" 
                alt="Monthly patterns" 
                className="slice-insight-card-image"
              />
            </div>
            <div className="slice-insight-caption">
              <h3 className="font-bricolage">Monthly patterns</h3>
              <p className="font-lato">Spot your weekly habits and seasonal surges at a single glance with intuitive charts.</p>
            </div>
          </div>

          {/* Card 3: Clear Breakdown */}
          <div className="slice-insight-card-item">
            <div className="slice-insight-img-wrapper">
              <img 
                src="https://res.cloudinary.com/slicepay/image/upload/f_auto,c_limit,w_1920,q_auto/v1771316409/website/slice-bank/desktop-card-clear-breakdown.webp" 
                alt="Clear breakdown" 
                className="slice-insight-card-image"
              />
            </div>
            <div className="slice-insight-caption">
              <h3 className="font-bricolage">Clear breakdown</h3>
              <p className="font-lato">Understand your highest expenses and stay ahead of your budgeting goals effortlessly.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
