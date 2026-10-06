import React from 'react';
import { Mail, ShieldCheck } from 'lucide-react';

export default function SliceFooter() {
  return (
    <footer className="slice-final-footer">
      {/* Background artwork */}
      <div className="slice-footer-bg-wrap">
        <picture>
          <source 
            srcSet="https://res.cloudinary.com/slicepay/image/upload/f_auto,c_limit,w_1920,q_auto/v1771864264/website/slice-bank/desktop-footer-bg.webp" 
            media="(min-width: 640px)" 
          />
          <img 
            src="https://res.cloudinary.com/slicepay/image/upload/f_auto,c_limit,w_1920,q_auto/v1771864264/website/slice-bank/desktop-footer-bg.webp" 
            alt="Footer background" 
            className="slice-footer-bg-img"
          />
        </picture>
      </div>

      <div className="slice-footer-wrap relative z-10">
        <div className="slice-footer-top-grid">
          {/* Logo & Description */}
          <div className="slice-footer-brand-side">
            <span className="slice-footer-wordmark font-bricolage">slice</span>
            <p className="slice-footer-tagline font-lato">
              slice is an RBI-licensed small finance bank built for a new India. Fully digital, transparent banking with zero balance, no hidden charges, and DICGC insured up to ₹5 lakh.
            </p>
            <div className="slice-footer-email-box">
              <Mail size={16} color="#D30AD7" />
              <a href="mailto:help@slice.bank.in" className="font-rubik">help@slice.bank.in • +91-8048329999</a>
            </div>
          </div>

          {/* Links */}
          <div className="slice-footer-nav-cols">
            <div className="footer-col-block">
              <h5 className="footer-col-heading font-rubik">PRODUCTS</h5>
              <a href="#upi-credit-card">Savings account</a>
              <a href="#upi-credit-card">UPI credit card</a>
              <a href="#grow-your-money">100% repo-rate</a>
              <a href="#know-where-your-money-goes">Categorization</a>
            </div>

            <div className="footer-col-block">
              <h5 className="footer-col-heading font-rubik">TRUST & SAFETY</h5>
              <a href="#safe-space">DICGC Insured</a>
              <a href="#safe-space">RBI Regulations</a>
              <a href="#safe-space">24/7 Human Care</a>
              <a href="#safe-space">Bank-grade Security</a>
            </div>

            <div className="footer-col-block">
              <h5 className="footer-col-heading font-rubik">LEGAL</h5>
              <a href="#">Privacy Policy</a>
              <a href="#">Terms & Conditions</a>
              <a href="#">Grievance Redressal</a>
              <a href="#">Regulatory Disclosures</a>
            </div>
          </div>
        </div>

        <div className="slice-footer-hr"></div>

        <div className="slice-footer-bottom-bar">
          <p className="slice-copy font-rubik">
            © {new Date().getFullYear()} slice Small Finance Bank Limited. All rights reserved.
          </p>
          <div className="slice-badge-tag">
            <ShieldCheck size={14} color="#00A63E" />
            <span className="font-rubik">DICGC Insured & RBI Regulated</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
