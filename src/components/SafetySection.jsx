import React from 'react';
import { ShieldAlert, UserCheck, ShieldCheck, Flag, Lock, Sparkles, CheckCircle2 } from 'lucide-react';

export default function SafetySection() {
  return (
    <section id="safety" className="safety-section">
      <div className="safety-card glass-card">
        <div className="safety-grid">
          {/* Left Column Text */}
          <div className="safety-text-col">
            <div className="section-pill glass-pill">
              <ShieldCheck size={14} className="text-cyan" />
              <span>Certified Child & Community Safety</span>
            </div>
            
            <h2 className="safety-heading">
              A safe, respectful haven <br />
              <span className="gradient-text">for real connections.</span>
            </h2>
            
            <p className="safety-subtext">
              Aura enforces strict safety and age verification policies. We have zero tolerance for minors, harassment, impersonation, or illicit behavior.
            </p>

            <div className="safety-points-list">
              <div className="safety-point-item">
                <div className="safety-icon-bullet">
                  <UserCheck size={18} className="text-cyan" />
                </div>
                <div>
                  <h4 className="safety-point-title">Strict 18+ Adult Community</h4>
                  <p className="safety-point-desc">Rigorous age-gating and DOB verification to prevent underage registrations.</p>
                </div>
              </div>

              <div className="safety-point-item">
                <div className="safety-icon-bullet">
                  <Flag size={18} className="text-pink" />
                </div>
                <div>
                  <h4 className="safety-point-title">Anonymous In-App Reporting & Instant Block</h4>
                  <p className="safety-point-desc">Report any profile anonymously in 2 taps. Offending accounts are reviewed by our trust & safety team within minutes.</p>
                </div>
              </div>

              <div className="safety-point-item">
                <div className="safety-icon-bullet">
                  <Lock size={18} className="text-purple" />
                </div>
                <div>
                  <h4 className="safety-point-title">Zero Tolerance CSAM & Law Enforcement Reporting</h4>
                  <p className="safety-point-desc">Compliant with regional and international child protection protocols, proactively escalating severe violations to safety authorities.</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column Visual / Badge */}
          <div className="safety-visual-col">
            <div className="safety-badge-card glass-pill">
              <div className="shield-large-glow">
                <ShieldCheck size={64} className="text-cyan shield-pulse" />
              </div>
              <h3 className="safety-badge-title">Aura Safety Shield</h3>
              <p className="safety-badge-caption">
                Continuous automated and human moderation active 24/7 across chats, media, and profiles.
              </p>
              <div className="safety-badge-stats">
                <div className="badge-stat">
                  <span className="stat-number">&lt; 15 min</span>
                  <span className="stat-label">Report Resolution</span>
                </div>
                <div className="badge-stat-divider"></div>
                <div className="badge-stat">
                  <span className="stat-number">100%</span>
                  <span className="stat-label">Human Verified</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
