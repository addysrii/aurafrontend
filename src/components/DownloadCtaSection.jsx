import React from 'react';
import { Download, Sparkles, Smartphone, QrCode, ArrowRight, ShieldCheck } from 'lucide-react';

export default function DownloadCtaSection() {
  return (
    <section id="download" className="download-section">
      <div className="download-card glass-card">
        <div className="download-ambient-orb"></div>

        <div className="download-inner-grid">
          <div className="download-text-pane">
            <div className="section-pill glass-pill">
              <Sparkles size={14} className="text-pink" />
              <span>Available Now</span>
            </div>

            <h2 className="download-headline">
              Ready to meet your <br />
              <span className="gradient-text">cosmic match?</span>
            </h2>

            <p className="download-subtext">
              Join thousands of verified singles who found genuine connection through astrological synastry. Free on Android and iOS.
            </p>

            {/* Direct Store Buttons */}
            <div className="store-buttons-row">
              <a 
                href="https://play.google.com/store/apps/details?id=com.addysrii.astrodatingapp" 
                target="_blank" 
                rel="noopener noreferrer"
                className="store-badge-btn glass-pill"
              >
                <div className="store-badge-icon">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M3.609 1.814L13.793 12 3.61 22.186c-.35-.23-.61-.63-.61-1.186V3c0-.556.26-.956.609-1.186zm11.3 9.07l2.25-2.25L5.42 2.054l9.489 8.83zm0 2.232l-9.49 8.83 11.74-6.58-2.25-2.25zm1.184-1.184l3.15 1.767c.92.516.92 1.353 0 1.869l-3.15 1.767-2.18-2.18 2.18-3.223z"/>
                  </svg>
                </div>
                <div className="store-badge-text">
                  <span className="store-pre">GET IT ON</span>
                  <span className="store-name">Google Play</span>
                </div>
              </a>

              <a 
                href="#" 
                className="store-badge-btn glass-pill"
                onClick={(e) => { e.preventDefault(); alert("iOS version available via TestFlight & App Store soon!"); }}
              >
                <div className="store-badge-icon">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.97 6.37c.62-.75 1.04-1.8 1.04-2.85 0-.15-.01-.29-.04-.44-.99.04-2.18.66-2.88 1.48-.56.65-.99 1.69-.99 2.76 0 .15.02.29.04.41 1.09.08 2.22-.55 2.83-1.36z"/>
                  </svg>
                </div>
                <div className="store-badge-text">
                  <span className="store-pre">DOWNLOAD ON THE</span>
                  <span className="store-name">App Store</span>
                </div>
              </a>
            </div>

            <div className="download-subnote">
              <ShieldCheck size={14} className="text-cyan" />
              <span>Requires Android 8.0+ or iOS 15.0+. Verified APK available.</span>
            </div>
          </div>

          {/* Right QR Code Scanner Card (slice style) */}
          <div className="download-qr-pane">
            <div className="qr-scanner-card glass-pill">
              <div className="qr-box">
                {/* Clean inline SVG QR code mockup */}
                <svg width="150" height="150" viewBox="0 0 150 150" fill="none" className="qr-svg">
                  <rect width="150" height="150" rx="16" fill="#FFFFFF"/>
                  {/* Outer markers */}
                  <rect x="15" y="15" width="36" height="36" rx="6" fill="#090B0E"/>
                  <rect x="21" y="21" width="24" height="24" rx="3" fill="#FFFFFF"/>
                  <rect x="27" y="27" width="12" height="12" rx="2" fill="#6C4DFF"/>

                  <rect x="99" y="15" width="36" height="36" rx="6" fill="#090B0E"/>
                  <rect x="105" y="21" width="24" height="24" rx="3" fill="#FFFFFF"/>
                  <rect x="111" y="27" width="12" height="12" rx="2" fill="#6C4DFF"/>

                  <rect x="15" y="99" width="36" height="36" rx="6" fill="#090B0E"/>
                  <rect x="21" y="105" width="24" height="24" rx="3" fill="#FFFFFF"/>
                  <rect x="27" y="111" width="12" height="12" rx="2" fill="#6C4DFF"/>

                  {/* QR Data Dots */}
                  <circle cx="65" cy="25" r="4" fill="#090B0E"/>
                  <circle cx="78" cy="25" r="4" fill="#090B0E"/>
                  <circle cx="65" cy="40" r="4" fill="#090B0E"/>
                  <circle cx="78" cy="52" r="4" fill="#6C4DFF"/>
                  <circle cx="25" cy="65" r="4" fill="#090B0E"/>
                  <circle cx="40" cy="65" r="4" fill="#090B0E"/>
                  <circle cx="65" cy="65" r="5" fill="#EC4899"/>
                  <circle cx="85" cy="65" r="4" fill="#090B0E"/>
                  <circle cx="105" cy="65" r="4" fill="#090B0E"/>
                  <circle cx="125" cy="65" r="4" fill="#090B0E"/>
                  <circle cx="65" cy="85" r="4" fill="#090B0E"/>
                  <circle cx="85" cy="85" r="4" fill="#6C4DFF"/>
                  <circle cx="105" cy="85" r="4" fill="#090B0E"/>
                  <circle cx="125" cy="85" r="4" fill="#090B0E"/>
                  <circle cx="65" cy="105" r="4" fill="#090B0E"/>
                  <circle cx="85" cy="115" r="4" fill="#090B0E"/>
                  <circle cx="105" cy="115" r="4" fill="#EC4899"/>
                  <circle cx="125" cy="115" r="4" fill="#090B0E"/>
                  <circle cx="65" cy="125" r="4" fill="#090B0E"/>
                  <circle cx="85" cy="130" r="4" fill="#090B0E"/>
                  {/* Center Emblem */}
                  <rect x="63" y="63" width="24" height="24" rx="6" fill="#6C4DFF"/>
                  <path d="M75 68L78 75L82 78L78 81L75 88L72 81L68 78L72 75Z" fill="#FFFFFF"/>
                </svg>
              </div>
              <div className="qr-caption">
                <span className="qr-caption-bold">Scan to Download</span>
                <span className="qr-caption-sub">Point phone camera to install instantly</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
