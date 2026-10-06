import React from 'react';
import { ShieldCheck, UserCheck, Flag, Lock, ArrowUpRight } from 'lucide-react';

export default function SafeSpaceSection() {
  return (
    <section id="safety" className="slice-safe-section">
      <div className="slice-safe-container">
        {/* Header */}
        <div className="slice-safe-header">
          <h2 className="slice-safe-title font-bricolage">
            A safe space<br />for real connection
          </h2>
          <p className="slice-safe-sub">
            Built with highest safety standards. We proactively protect our community with real-time biometric verification and continuous trust moderation.
          </p>
        </div>

        {/* 3 Safety Cards Grid (Slice style) */}
        <div className="slice-safe-grid">
          <div className="slice-safe-card">
            <div className="safe-card-icon-circle">
              <UserCheck size={28} color="#450177" />
            </div>
            <h3 className="safe-card-heading font-bricolage">Strictly 18+ & Verified</h3>
            <p className="safe-card-text">
              Every member verifies their age and identity through 3D liveness detection before entering the matchmaking orbit.
            </p>
          </div>

          <div className="slice-safe-card">
            <div className="safe-card-icon-circle">
              <Flag size={28} color="#D30AD7" />
            </div>
            <h3 className="safe-card-heading font-bricolage">Anonymous In-App Reporting</h3>
            <p className="safe-card-text">
              Block or report any suspicious behavior discreetly. Offending profiles are investigated and suspended within minutes.
            </p>
          </div>

          <div className="slice-safe-card">
            <div className="safe-card-icon-circle">
              <Lock size={28} color="#00A63E" />
            </div>
            <h3 className="safe-card-heading font-bricolage">End-to-End Privacy</h3>
            <p className="safe-card-text">
              Your birth chart data and chat messages are encrypted. We never monetize or sell personal data to advertisers.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
