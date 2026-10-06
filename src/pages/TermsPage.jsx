import React from 'react';
import { Link } from 'react-router-dom';
import SubpageLayout from '../components/SubpageLayout';

const TOC = [
  { id: 'acceptance', label: '1. Acceptance of terms' },
  { id: 'eligibility', label: '2. Eligibility (18+)' },
  { id: 'account', label: '3. Your account' },
  { id: 'conduct', label: '4. Acceptable use' },
  { id: 'content', label: '5. Content you share' },
  { id: 'astrology', label: '6. Astrological guidance' },
  { id: 'safety', label: '7. Meeting people safely' },
  { id: 'payments', label: '8. Subscriptions & billing' },
  { id: 'termination', label: '9. Suspension & termination' },
  { id: 'liability', label: '10. Liability limits' },
  { id: 'law', label: '11. Governing law' },
  { id: 'changes', label: '12. Changes' },
  { id: 'contact', label: '13. Contact us' },
];

export default function TermsPage() {
  return (
    <SubpageLayout
      title="Terms & Conditions"
      eyebrow="Legal · Aura Dating"
      subtitle="These terms explain what you can expect from Aura Dating, and what we expect from you as a member of the community."
      badges={['18+ only', 'Governed by Indian law', '13 sections']}
      toc={TOC}
    >
      {/* 1. Acceptance */}
      <section id="acceptance" className="subpage-section">
        <div className="subpage-section-header">
          <span className="subpage-section-num">1</span>
          <span className="subpage-section-tag">Section 1</span>
        </div>
        <h2>Acceptance of these terms</h2>
        <div className="subpage-prose">
          <p>
            These Terms &amp; Conditions govern your access to and use of the Aura Dating website, application and related services (together, the “Services”). By creating an account, joining our waitlist, or otherwise using the Services, you agree to be bound by these terms.
          </p>
          <p>
            If you do not agree with any part of these terms, please do not use the Services.
          </p>
        </div>
      </section>

      {/* 2. Eligibility */}
      <section id="eligibility" className="subpage-section">
        <div className="subpage-section-header">
          <span className="subpage-section-num">2</span>
          <span className="subpage-section-tag">Section 2</span>
        </div>
        <h2>Who can use Aura</h2>
        <div className="subpage-prose">
          <ul className="subpage-checklist">
            <li>You must be at least 18 years old to create an account or use the Services.</li>
            <li>You must be legally capable of entering into a binding contract in your jurisdiction.</li>
            <li>You must not have been previously removed from the Services for a violation of these terms.</li>
            <li>You must not be listed on any government prohibited-persons list or sex offender registry.</li>
          </ul>
          <div className="subpage-callout">
            <h3>Strictly 18+</h3>
            <p>
              Aura is an adults-only service. Accounts suspected of belonging to minors are removed immediately. See our <Link to="/child-policy">Child Protection Policy</Link>.
            </p>
          </div>
        </div>
      </section>

      {/* 3. Account */}
      <section id="account" className="subpage-section">
        <div className="subpage-section-header">
          <span className="subpage-section-num">3</span>
          <span className="subpage-section-tag">Section 3</span>
        </div>
        <h2>Your account and information</h2>
        <div className="subpage-prose">
          <p>
            You are responsible for the accuracy of the information you provide, including your name, date of birth, time of birth and place of birth, which are used to generate astrological insights. Inaccurate birth details will produce inaccurate insights.
          </p>
          <ul className="subpage-checklist">
            <li>Keep your login credentials confidential; you are responsible for activity on your account.</li>
            <li>One person, one account. Impersonation and fake profiles are prohibited.</li>
            <li>Notify us immediately at <a href="mailto:support@auradating.co.in">support@auradating.co.in</a> if you suspect unauthorised access.</li>
          </ul>
        </div>
      </section>

      {/* 4. Conduct */}
      <section id="conduct" className="subpage-section">
        <div className="subpage-section-header">
          <span className="subpage-section-num">4</span>
          <span className="subpage-section-tag">Section 4</span>
        </div>
        <h2>Community conduct</h2>
        <div className="subpage-prose">
          <p>While using Aura, you agree not to:</p>
          <ul className="subpage-checklist">
            <li>Harass, abuse, threaten, stalk or defame any other user.</li>
            <li>Post nudity, sexually explicit, violent or otherwise unlawful content.</li>
            <li>Solicit money, promote commercial services, or run scams of any kind.</li>
            <li>Misrepresent your identity, age, or relationship intentions.</li>
            <li>Scrape, reverse-engineer, or attempt to interfere with the Services or their security.</li>
            <li>Use the Services for any unlawful purpose or in violation of Indian law.</li>
          </ul>
        </div>
      </section>

      {/* 5. Content */}
      <section id="content" className="subpage-section">
        <div className="subpage-section-header">
          <span className="subpage-section-num">5</span>
          <span className="subpage-section-tag">Section 5</span>
        </div>
        <h2>Content you share</h2>
        <div className="subpage-prose">
          <p>
            You retain ownership of the photos, text and other content you upload. By uploading, you grant Aura a non-exclusive, worldwide, royalty-free licence to host, store, display and adapt that content solely for the purpose of operating and improving the Services.
          </p>
        </div>
      </section>

      {/* 6. Astrology */}
      <section id="astrology" className="subpage-section">
        <div className="subpage-section-header">
          <span className="subpage-section-num">6</span>
          <span className="subpage-section-tag">Section 6</span>
        </div>
        <h2>Astrological insights are for guidance only</h2>
        <div className="subpage-prose">
          <p>
            Aura provides astrological and compatibility insights for entertainment, reflection and guidance purposes. They are not a prediction, guarantee or professional advice of any kind — including medical, psychological, legal or financial advice.
          </p>
          <div className="subpage-callout">
            <h3>No Guarantee of Outcomes</h3>
            <p>
              Aura does not guarantee matches, responses, relationships, or any particular outcome from using the Services. Decisions you make based on astrological insights are your own.
            </p>
          </div>
        </div>
      </section>

      {/* 7. Safety */}
      <section id="safety" className="subpage-section">
        <div className="subpage-section-header">
          <span className="subpage-section-num">7</span>
          <span className="subpage-section-tag">Section 7</span>
        </div>
        <h2>Meeting people safely</h2>
        <div className="subpage-prose">
          <p>
            Aura does not conduct criminal background checks on users. You are solely responsible for your interactions with other users, online and offline.
          </p>
          <ul className="subpage-checklist">
            <li>Meet in public places for the first few dates and tell a friend where you are going.</li>
            <li>Never send money or share financial details with someone you met on Aura.</li>
            <li>Report suspicious behaviour immediately to <a href="mailto:support@auradating.co.in">support@auradating.co.in</a>.</li>
          </ul>
        </div>
      </section>

      {/* 8. Payments */}
      <section id="payments" className="subpage-section">
        <div className="subpage-section-header">
          <span className="subpage-section-num">8</span>
          <span className="subpage-section-tag">Section 8</span>
        </div>
        <h2>Paid features, subscriptions and billing</h2>
        <div className="subpage-prose">
          <p>
            Some features may be offered on a paid or subscription basis. Prices are displayed before purchase and are inclusive of applicable taxes. Subscriptions renew automatically unless cancelled prior to the renewal date.
          </p>
          <p>
            Refunds are handled as described in our <Link to="/refund-policy">Refund Policy</Link>.
          </p>
        </div>
      </section>

      {/* 9. Termination */}
      <section id="termination" className="subpage-section">
        <div className="subpage-section-header">
          <span className="subpage-section-num">9</span>
          <span className="subpage-section-tag">Section 9</span>
        </div>
        <h2>Suspension and termination</h2>
        <div className="subpage-prose">
          <p>
            You may delete your account at any time from within the app or by writing to support. We may suspend or terminate your access if you breach these terms or if required by law.
          </p>
        </div>
      </section>

      {/* 10. Liability */}
      <section id="liability" className="subpage-section">
        <div className="subpage-section-header">
          <span className="subpage-section-num">10</span>
          <span className="subpage-section-tag">Section 10</span>
        </div>
        <h2>Disclaimers and limitation of liability</h2>
        <div className="subpage-prose">
          <p>
            The Services are provided on an “as is” and “as available” basis. To the maximum extent permitted by Indian law, Aura Dating disclaims all warranties, and is not liable for indirect or consequential damages. Where liability cannot be excluded, total liability is capped at amounts paid in the preceding three months.
          </p>
        </div>
      </section>

      {/* 11. Law */}
      <section id="law" className="subpage-section">
        <div className="subpage-section-header">
          <span className="subpage-section-num">11</span>
          <span className="subpage-section-tag">Section 11</span>
        </div>
        <h2>Governing law and disputes</h2>
        <div className="subpage-prose">
          <p>
            These terms are governed by the laws of India. Any disputes arising in connection with the Services shall be subject to the exclusive jurisdiction of the competent courts in India.
          </p>
        </div>
      </section>

      {/* 12. Changes */}
      <section id="changes" className="subpage-section">
        <div className="subpage-section-header">
          <span className="subpage-section-num">12</span>
          <span className="subpage-section-tag">Section 12</span>
        </div>
        <h2>Changes to these terms</h2>
        <div className="subpage-prose">
          <p>
            We may update these terms periodically. Continued use of the Services after revisions take effect constitutes acceptance of the revised terms.
          </p>
        </div>
      </section>

      {/* 13. Contact */}
      <section id="contact" className="subpage-section">
        <div className="subpage-section-header">
          <span className="subpage-section-num">13</span>
          <span className="subpage-section-tag">Section 13</span>
        </div>
        <h2>Contact us</h2>
        <div className="subpage-prose">
          <p>
            Questions regarding these terms? Contact our support team:
          </p>
          <div className="subpage-contact-card">
            <span className="card-tag">Legal &amp; User Support</span>
            <a href="mailto:support@auradating.co.in" className="card-link">
              support@auradating.co.in
            </a>
          </div>
        </div>
      </section>
    </SubpageLayout>
  );
}
