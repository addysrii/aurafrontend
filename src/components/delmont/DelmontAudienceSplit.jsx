import React from 'react';
import { Compass, Moon, Sparkles, Heart, ShieldCheck, Calendar, Users, Eye } from 'lucide-react';

export default function DelmontAudienceSplit() {
  return (
    <section className="delmont-audience delmont-section" id="audience">
      <div className="delmont-audience-grid">
        {/* Column 1: For Intentional Singles */}
        <div className="delmont-audience-col">
          <h3>For intentional singles</h3>
          <div className="delmont-audience-line" />
          
          <ul className="delmont-audience-steps">
            <li className="delmont-audience-step-item">
              <span>Verified birth charts — real synastry beyond bios</span>
              <div className="delmont-step-icon">
                <Compass size={18} />
              </div>
            </li>
            
            <li className="delmont-audience-step-item">
              <span>Planetary chemistry — Sun, Moon & Venus compatibility</span>
              <div className="delmont-step-icon">
                <Moon size={18} />
              </div>
            </li>
            
            <li className="delmont-audience-step-item">
              <span>Cosmic timing — discover dates when transit energies align</span>
              <div className="delmont-step-icon">
                <Calendar size={18} />
              </div>
            </li>

            <li className="delmont-audience-step-item">
              <span>Curated introductions with relationship-ready matches</span>
              <div className="delmont-step-icon">
                <Heart size={18} />
              </div>
            </li>
          </ul>
        </div>

        {/* Column 2: For Modern Believers */}
        <div className="delmont-audience-col">
          <h3>For modern believers</h3>
          <div className="delmont-audience-line" />
          
          <ul className="delmont-audience-steps">
            <li className="delmont-audience-step-item">
              <span>100% human-verified profiles — zero catfishes or spam</span>
              <div className="delmont-step-icon">
                <ShieldCheck size={18} />
              </div>
            </li>
            
            <li className="delmont-audience-step-item">
              <span>Deep conversation sparks tailored to shared planetary houses</span>
              <div className="delmont-step-icon">
                <Sparkles size={18} />
              </div>
            </li>
            
            <li className="delmont-audience-step-item">
              <span>Private community of creatives, founders & conscious singles</span>
              <div className="delmont-step-icon">
                <Users size={18} />
              </div>
            </li>

            <li className="delmont-audience-step-item">
              <span>Real-world dates arranged at partner lounge & cultural venues</span>
              <div className="delmont-step-icon">
                <Eye size={18} />
              </div>
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}
