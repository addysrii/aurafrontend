import React from 'react';
import { ShieldCheck, PhoneCall, Lock } from 'lucide-react';

export default function SliceSafeSpace() {
  return (
    <section id="safe-space" className="slice-safe-space-section">
      <div className="slice-safe-space-shell">
        {/* Background artwork from Slice */}
        <picture className="slice-safe-bg-picture">
          <source 
            srcSet="https://res.cloudinary.com/slicepay/image/upload/f_auto,c_limit,w_1920,q_auto/v1771864263/website/slice-bank/desktop-safe-space-bg.webp" 
            media="(min-width: 640px)" 
          />
          <img 
            src="https://res.cloudinary.com/slicepay/image/upload/f_auto,c_limit,w_1920,q_auto/v1771864263/website/slice-bank/desktop-safe-space-bg.webp" 
            alt="Safe space" 
            className="slice-safe-bg-img"
          />
        </picture>

        <div className="slice-safe-content-grid">
          {/* Left Column: Heading and Promises */}
          <div className="slice-safe-text-col">
            <div className="slice-dicgc-badge">
              <ShieldCheck size={18} color="#00A63E" />
              <span className="font-rubik">DICGC Insured up to ₹5,00,000</span>
            </div>

            <h2 className="slice-safe-title font-bricolage">
              Bank in a<br />safe space
            </h2>

            <p className="slice-safe-desc font-lato">
              We are available 24/7. When you reach out to us, you speak with a real human. No bots, no canned answers.
            </p>

            <div className="slice-safe-points">
              <div className="slice-point-item">
                <div className="point-icon-box">
                  <PhoneCall size={18} color="#450177" />
                </div>
                <div>
                  <h4 className="font-bricolage">24/7 Human support</h4>
                  <p className="font-lato">Direct phone & in-app chat assistance whenever you need it.</p>
                </div>
              </div>

              <div className="slice-point-item">
                <div className="point-icon-box">
                  <Lock size={18} color="#450177" />
                </div>
                <div>
                  <h4 className="font-bricolage">Bank-grade security</h4>
                  <p className="font-lato">RBI licensed Small Finance Bank with 256-bit encryption.</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Customer Support Visual */}
          <div className="slice-safe-visual-col">
            <div className="slice-support-card">
              <img 
                src="https://res.cloudinary.com/slicepay/image/upload/f_auto,c_limit,w_1920,q_auto/v1771930847/website/slice-bank/desktop-customer-support.webp" 
                alt="24/7 Human Support" 
                className="slice-support-img"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
