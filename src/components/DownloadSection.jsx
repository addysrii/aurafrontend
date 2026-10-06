import React from 'react';
import { ShieldCheck, ArrowRight, Smartphone } from 'lucide-react';

export default function DownloadSection() {
  return (
    <section id="download" className="luxury-download-section">
      <div className="download-container">
        <div className="download-hero-card">
          <div className="download-ambient-glow"></div>

          <div className="download-content-split">
            <div className="download-text-side">
              <div className="luxury-capsule download-status-badge">
                <ShieldCheck size={14} className="text-gold" />
                <span className="font-syne">OFFICIAL RELEASE</span>
              </div>

              <h2 className="download-title font-syne">
                Step into your <br />
                <span className="gold-gradient-text">celestial alignment.</span>
              </h2>

              <p className="download-desc">
                Join verified singles across India who left superficial swipe culture behind for genuine astrological chemistry. Available free on Android and iOS.
              </p>

              <div className="download-buttons-cluster">
                <a 
                  href="https://play.google.com/store/apps/details?id=com.addysrii.astrodatingapp" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="download-store-button luxury-capsule"
                >
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="#FFFFFF">
                    <path d="M3.609 1.814L13.793 12 3.61 22.186c-.35-.23-.61-.63-.61-1.186V3c0-.556.26-.956.609-1.186zm11.3 9.07l2.25-2.25L5.42 2.054l9.489 8.83zm0 2.232l-9.49 8.83 11.74-6.58-2.25-2.25zm1.184-1.184l3.15 1.767c.92.516.92 1.353 0 1.869l-3.15 1.767-2.18-2.18 2.18-3.223z"/>
                  </svg>
                  <div className="store-meta font-syne">
                    <span className="store-sub">GET IT ON</span>
                    <span className="store-name">Google Play</span>
                  </div>
                </a>

                <a 
                  href="#" 
                  onClick={(e) => { e.preventDefault(); alert("iOS app coming soon on App Store!"); }}
                  className="download-store-button luxury-capsule"
                >
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="#FFFFFF">
                    <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.97 6.37c.62-.75 1.04-1.8 1.04-2.85 0-.15-.01-.29-.04-.44-.99.04-2.18.66-2.88 1.48-.56.65-.99 1.69-.99 2.76 0 .15.02.29.04.41 1.09.08 2.22-.55 2.83-1.36z"/>
                  </svg>
                  <div className="store-meta font-syne">
                    <span className="store-sub">DOWNLOAD ON THE</span>
                    <span className="store-name">App Store</span>
                  </div>
                </a>
              </div>

              <div className="download-compliance-note">
                <ShieldCheck size={14} className="text-gold" />
                <span>Strictly 18+ Adult Community • Certified Biometric Verification</span>
              </div>
            </div>

            {/* QR Scanner Side */}
            <div className="download-qr-side">
              <div className="qr-luxury-frame luxury-capsule">
                <div className="qr-white-card">
                  <svg width="140" height="140" viewBox="0 0 140 140" fill="none">
                    <rect width="140" height="140" rx="12" fill="#FFFFFF"/>
                    <rect x="12" y="12" width="34" height="34" rx="6" fill="#060709"/>
                    <rect x="18" y="18" width="22" height="22" rx="3" fill="#FFFFFF"/>
                    <rect x="23" y="23" width="12" height="12" rx="2" fill="#E5B869"/>

                    <rect x="94" y="12" width="34" height="34" rx="6" fill="#060709"/>
                    <rect x="100" y="18" width="22" height="22" rx="3" fill="#FFFFFF"/>
                    <rect x="105" y="23" width="12" height="12" rx="2" fill="#E5B869"/>

                    <rect x="12" y="94" width="34" height="34" rx="6" fill="#060709"/>
                    <rect x="18" y="100" width="22" height="22" rx="3" fill="#FFFFFF"/>
                    <rect x="23" y="105" width="12" height="12" rx="2" fill="#E5B869"/>

                    <circle cx="60" cy="24" r="4" fill="#060709"/>
                    <circle cx="75" cy="24" r="4" fill="#060709"/>
                    <circle cx="60" cy="40" r="4" fill="#060709"/>
                    <circle cx="75" cy="50" r="4" fill="#E5B869"/>
                    <circle cx="24" cy="60" r="4" fill="#060709"/>
                    <circle cx="40" cy="60" r="4" fill="#060709"/>
                    <circle cx="60" cy="60" r="5" fill="#E5B869"/>
                    <circle cx="80" cy="60" r="4" fill="#060709"/>
                    <circle cx="100" cy="60" r="4" fill="#060709"/>
                    <circle cx="120" cy="60" r="4" fill="#060709"/>
                    <circle cx="60" cy="80" r="4" fill="#060709"/>
                    <circle cx="80" cy="80" r="4" fill="#E5B869"/>
                    <circle cx="100" cy="80" r="4" fill="#060709"/>
                    <circle cx="120" cy="80" r="4" fill="#060709"/>
                    <circle cx="60" cy="100" r="4" fill="#060709"/>
                    <circle cx="80" cy="110" r="4" fill="#060709"/>
                    <circle cx="100" cy="110" r="4" fill="#E5B869"/>
                    <circle cx="120" cy="110" r="4" fill="#060709"/>
                  </svg>
                </div>
                <span className="qr-prompt font-syne">Scan to Install on Mobile</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
