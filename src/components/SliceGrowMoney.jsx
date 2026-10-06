import React, { useState } from 'react';

export default function SliceGrowMoney() {
  const [sliderVal, setSliderVal] = useState(25);

  const earnings = Math.round(50000 + sliderVal * 1198);
  const earnSlice = (500000 + sliderVal * 6000).toLocaleString('en-IN');
  const earnTrad = (450000 + sliderVal * 4800).toLocaleString('en-IN');

  return (
    <section id="grow-your-money" className="slice-exact-grow-section">
      <div className="slice-grow-wrapper">
        <div className="slice-grow-shell">
          {/* Authentic Slice purple background */}
          <div className="slice-grow-bg-layer">
            <picture>
              <source 
                srcSet="https://res.cloudinary.com/slicepay/image/upload/f_auto,c_limit,w_1920,q_auto/v1771864264/website/slice-bank/desktop-grow-your-money-bg.webp" 
                media="(min-width: 640px)" 
              />
              <img 
                src="https://res.cloudinary.com/slicepay/image/upload/f_auto,c_limit,w_1920,q_auto/v1771864264/website/slice-bank/desktop-grow-your-money-bg.webp" 
                alt="Grow your money background" 
                className="slice-grow-bg-img"
              />
            </picture>
          </div>

          <div className="slice-grow-inner-content">
            {/* Main Title */}
            <h2 className="slice-grow-title font-bricolage">
              Grow your money,<br />
              transparently
            </h2>

            {/* Cards Row (Slice exact 3 cards) */}
            <div className="slice-grow-three-cards">
              {/* Card 1: No minimum balance */}
              <div className="slice-glass-card-item">
                <h3 className="slice-glass-card-title font-bricolage">
                  No minimum<br />balance
                </h3>
                <p className="slice-glass-card-p font-lato">
                  Zero balance savings account with no hidden conditions or hidden charges.
                </p>
              </div>

              {/* Card 2: Interest credited every day */}
              <div className="slice-glass-card-item">
                <h3 className="slice-glass-card-title font-bricolage">
                  Interest credited<br />every day
                </h3>
                <div className="slice-card-media-ratio">
                  <img 
                    src="https://res.cloudinary.com/slicepay/image/upload/f_auto,c_limit,w_1920,q_auto/v1770290965/website/slice-bank/desktop-grow-your-money-txn.webp" 
                    alt="Interest Credited Daily" 
                    className="slice-ratio-img"
                  />
                </div>
                <p className="slice-glass-card-p font-lato">
                  Watch your balance grow every single day. Interest paid daily, not monthly or quarterly.
                </p>
              </div>

              {/* Card 3: Linked to 100% repo-rate (Interactive Slider Card) */}
              <div className="slice-glass-card-item slice-interactive-calc-card">
                <h3 className="slice-glass-card-title font-bricolage">
                  Linked to 100%<br />repo-rate
                </h3>

                {/* White Box Inside */}
                <div className="slice-calc-white-surface">
                  <div className="slice-calc-stat-center">
                    <h4 className="slice-calc-big-val font-rubik">₹{earnings.toLocaleString('en-IN')}</h4>
                    <p className="slice-calc-sub-val font-rubik">Additional earnings in 5Y</p>
                  </div>

                  {/* Compare Rows */}
                  <div className="slice-calc-compare-group">
                    <div className="slice-compare-item">
                      <div className="compare-text-col">
                        <span className="compare-name font-rubik">Earn with slice</span>
                        <span className="compare-rate font-rubik">@5.25% p.a.</span>
                      </div>
                      <span className="compare-amount-green font-rubik">₹{earnSlice}</span>
                    </div>

                    <div className="slice-compare-item">
                      <div className="compare-text-col">
                        <span className="compare-name font-rubik">Traditional savings a/c</span>
                        <span className="compare-rate font-rubik">@~2.62% p.a.</span>
                      </div>
                      <span className="compare-amount-muted font-rubik">₹{earnTrad}</span>
                    </div>
                  </div>

                  {/* Slider */}
                  <div className="slice-calc-slider-box">
                    <div 
                      className="slice-slider-badge-val font-rubik"
                      style={{ left: `${(sliderVal / 50) * 100}%` }}
                    >
                      ₹{(sliderVal * 20000).toLocaleString('en-IN')}
                    </div>
                    <input 
                      type="range"
                      min="1"
                      max="50"
                      value={sliderVal}
                      onChange={(e) => setSliderVal(Number(e.target.value))}
                      className="slice-range-element"
                      aria-label="Investment amount slider"
                    />
                  </div>
                </div>

                <p className="slice-glass-card-p font-lato">
                  Your interest rate moves with RBI repo rate. Completely transparent, no hidden calculations.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
