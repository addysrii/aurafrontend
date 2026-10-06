import React from 'react';
import SubpageLayout from '../components/SubpageLayout';

const TOC = [
  { id: 'introduction', label: '1. Introduction' },
  { id: 'what-data', label: '2. What data we process' },
  { id: 'sources', label: '3. Where we collect it from' },
  { id: 'ai-services', label: '4. AI services & processing' },
  { id: 'sharing', label: '5. Who we share it with' },
  { id: 'refunds', label: '6. Refunds' },
  { id: 'retention', label: '7. Retention' },
  { id: 'transfer', label: '8. Transfer of data' },
  { id: 'rights', label: '9. Your rights' },
  { id: 'third-party', label: '10. Third-party choices' },
  { id: 'security', label: '11. Security' },
  { id: 'children', label: '12. Children’s privacy' },
  { id: 'links', label: '13. External links' },
  { id: 'changes', label: '14. Changes to policy' },
  { id: 'contact', label: '15. Contact us' },
];

export default function PrivacyPage() {
  return (
    <SubpageLayout
      title="Privacy Policy"
      eyebrow="Legal · Aura Dating"
      subtitle="How we collect, use, share and safeguard your personal data across India's first AI-astrology powered dating experience."
      badges={['Last updated: 27 August 2026', 'DPDP Act, 2023 aligned', '15 sections']}
      toc={TOC}
    >
      {/* 1. Introduction */}
      <section id="introduction" className="subpage-section">
        <div className="subpage-section-header">
          <span className="subpage-section-num">1</span>
          <span className="subpage-section-tag">Section 1</span>
        </div>
        <h2>Introduction</h2>
        <div className="subpage-prose">
          <p>
            Aura Dating (the “Company”, “we”, “us”, or “our”) values your privacy and is committed to safeguarding personal data relating to you (“User”, “you”, or “your”). We operate India's first AI-astrology powered dating app (“Aura Dating”), which leverages large language models (“LLMs”) and our AI-powered astrology engine to replicate the nuances of a human matchmaker and provide a modern dating experience through astrological compatibility (the “Services”).
          </p>
          <div className="subpage-callout">
            <h3>“Personal Data”</h3>
            <p>
              “Personal Data” refers to any information which can be used to identify you, such as name, address, phone number, or billing information. This Privacy Policy describes our policies and procedures on the collection, use and disclosure of your Personal Data when you access Aura Dating and use the Services, and tells you about your privacy rights and how the law protects you.
            </p>
          </div>
          <p>
            We use your Personal Data to provide and improve Aura Dating and our Services. By using our Services, you agree to the collection and use of information in accordance with this Privacy Policy as well as our Terms and Conditions.
          </p>
        </div>
      </section>

      {/* 2. What data we process */}
      <section id="what-data" className="subpage-section">
        <div className="subpage-section-header">
          <span className="subpage-section-num">2</span>
          <span className="subpage-section-tag">Section 2</span>
        </div>
        <h2>What data do we process, and why?</h2>
        <div className="subpage-prose">
          <p>
            To provide access to our AI-astrology powered dating app and its Services, we process data transmitted by you or generated through your use of the Services, including your Personal Data:
          </p>

          <div className="subpage-table-wrap">
            <table className="subpage-table">
              <thead>
                <tr>
                  <th style={{ width: '40%' }}>Data Category</th>
                  <th>How We Use It and Why</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>
                    <strong>Contact details and profile information</strong> — full name, phone number, email address, gender, sexuality, nationality and geolocation.
                  </td>
                  <td>
                    <ul>
                      <li>Creating and managing your account and dating profile.</li>
                      <li>Verifying your identity.</li>
                      <li>Contacting you regarding updates, security notices, and surveys.</li>
                      <li>Meeting legal and regulatory norms under Indian law.</li>
                    </ul>
                  </td>
                </tr>
                <tr>
                  <td>
                    <strong>Prompt responses, attributes &amp; preferences</strong> — sexuality, age, photos, voice interaction, height, beliefs, career.<br /><br />
                    <strong>Astrological details</strong> — place of birth, time of birth, date of birth, name and gender.
                  </td>
                  <td>
                    <ul>
                      <li>Suggesting compatible matches as part of the Services.</li>
                      <li>AI-powered astrological matchmaking and compatibility scoring.</li>
                      <li>Compliance with DPDP Act 2023, IT Act 2000, and Intermediary Guidelines.</li>
                    </ul>
                  </td>
                </tr>
                <tr>
                  <td>
                    <strong>Payment and billing information</strong> — payment records, status, order history, invoice and refund details.
                  </td>
                  <td>
                    <ul>
                      <li>Processing payments, maintaining billing records, and tax compliance.</li>
                      <li>Fulfilling orders and providing customer support.</li>
                    </ul>
                  </td>
                </tr>
                <tr>
                  <td>
                    <strong>Usage &amp; diagnostic data</strong> — IP address, device identifiers, app navigation timestamps, diagnostic telemetry.
                  </td>
                  <td>
                    <ul>
                      <li>Ensuring security of the Services and monitoring for fraud.</li>
                      <li>Evaluating and improving app performance and matchmaking quality.</li>
                    </ul>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* 3. Sources */}
      <section id="sources" className="subpage-section">
        <div className="subpage-section-header">
          <span className="subpage-section-num">3</span>
          <span className="subpage-section-tag">Section 3</span>
        </div>
        <h2>From where do we collect your Personal Data?</h2>
        <div className="subpage-prose">
          <ul className="subpage-checklist">
            <li><strong>Directly from you</strong> — any Personal Data you upload or share with us on Aura Dating or through official communication channels.</li>
            <li><strong>Automatically</strong> — when you use Aura Dating and access our Services, automated telemetry collects technical and behavioral analytics to improve your experience.</li>
            <li><strong>From third parties</strong> — such as authentication providers (Google Sign-In), third-party AI providers, and infrastructure analytics.</li>
          </ul>
        </div>
      </section>

      {/* 4. AI Services */}
      <section id="ai-services" className="subpage-section">
        <div className="subpage-section-header">
          <span className="subpage-section-num">4</span>
          <span className="subpage-section-tag">Section 4</span>
        </div>
        <h2>AI services and data processing</h2>
        <div className="subpage-prose">
          <p>
            Aura Dating uses artificial intelligence to power core features, including voice conversations with our AI-powered astrologer, personalised matchmaking, photo analysis and chat-based insights. To provide these features, we transmit specific categories of your Personal Data to vetted third-party AI providers:
          </p>

          <div className="subpage-table-wrap">
            <table className="subpage-table">
              <thead>
                <tr>
                  <th>Service Provider</th>
                  <th>Purpose</th>
                  <th>Data Transmitted</th>
                  <th>Privacy Policy</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><strong>OpenAI, L.L.C.</strong></td>
                  <td>Birth details processing</td>
                  <td>Algorithm supporting astrological compatibility</td>
                  <td><a href="https://openai.com/policies/privacy-policy" target="_blank" rel="noreferrer">openai.com/policies/privacy-policy</a></td>
                </tr>
                <tr>
                  <td><strong>Claude AI (Anthropic)</strong></td>
                  <td>Astrological predictions</td>
                  <td>Dating profile matching &amp; synastry scoring</td>
                  <td><a href="https://claude.ai/new#settings/data-privacy-controls" target="_blank" rel="noreferrer">claude.ai privacy controls</a></td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className="subpage-callout">
            <h3>Your Consent</h3>
            <p>
              You must consent to this processing during onboarding to use AI features. Consent is captured with an explicit checkbox before any data is sent. You may withdraw consent at any time by writing to <a href="mailto:support@auradating.co.in">support@auradating.co.in</a>. None of our providers use your personal data to train their public models.
            </p>
          </div>
        </div>
      </section>

      {/* 5. Sharing */}
      <section id="sharing" className="subpage-section">
        <div className="subpage-section-header">
          <span className="subpage-section-num">5</span>
          <span className="subpage-section-tag">Section 5</span>
        </div>
        <h2>With whom do we share your Personal Data?</h2>
        <div className="subpage-prose">
          <p>
            We share your Personal Data only in accordance with this Privacy Policy and applicable Indian laws (DPDP Act 2023, IT Act 2000):
          </p>
          <ul className="subpage-checklist">
            <li><strong>Service Providers:</strong> Cloud hosting, SMS/WhatsApp gateways, database storage, and customer support tooling.</li>
            <li><strong>Other Users:</strong> Profile information is shared with other users only upon your clear mutual matching or interaction.</li>
            <li><strong>Legal &amp; Regulatory:</strong> When required by court order, law enforcement, or statutory obligation under Indian law.</li>
            <li><strong>Affiliates &amp; Business Transactions:</strong> In connection with corporate restructuring, merger, or asset acquisition with advance notice.</li>
          </ul>
        </div>
      </section>

      {/* 6. Refunds */}
      <section id="refunds" className="subpage-section">
        <div className="subpage-section-header">
          <span className="subpage-section-num">6</span>
          <span className="subpage-section-tag">Section 6</span>
        </div>
        <h2>Refunds</h2>
        <div className="subpage-prose">
          <p>
            The customer must provide a reason for the refund. Within 72 hours (3 days) thereafter, the refund shall be processed after consideration of the reasoning given by the user in accordance with our Refund Policy.
          </p>
        </div>
      </section>

      {/* 7. Retention */}
      <section id="retention" className="subpage-section">
        <div className="subpage-section-header">
          <span className="subpage-section-num">7</span>
          <span className="subpage-section-tag">Section 7</span>
        </div>
        <h2>Retention of your Personal Data</h2>
        <div className="subpage-prose">
          <p>
            The Company retains your Personal Data only for as long as is necessary for the purposes set out in this Privacy Policy. If you delete your account, your data is permanently scrubbed except where retention is mandated by the Digital Personal Data Protection Act, 2023.
          </p>
        </div>
      </section>

      {/* 8. Transfer */}
      <section id="transfer" className="subpage-section">
        <div className="subpage-section-header">
          <span className="subpage-section-num">8</span>
          <span className="subpage-section-tag">Section 8</span>
        </div>
        <h2>Transfer of your Personal Data</h2>
        <div className="subpage-prose">
          <p>
            Dating app user information and monthly/yearly payment information is saved and stored securely in India with strict data residency controls.
          </p>
        </div>
      </section>

      {/* 9. Your Rights */}
      <section id="rights" className="subpage-section">
        <div className="subpage-section-header">
          <span className="subpage-section-num">9</span>
          <span className="subpage-section-tag">Section 9</span>
        </div>
        <h2>Your rights under Indian Law</h2>
        <div className="subpage-prose">
          <ul className="subpage-checklist">
            <li><strong>Right to Access &amp; Correction:</strong> Review, update, amend or delete your profile at any time.</li>
            <li><strong>Right to Withdraw Consent:</strong> Revoke consent for AI processing or communications.</li>
            <li><strong>Right to Grievance Redressal:</strong> Raise concerns to our Grievance Officer at <a href="mailto:support@auradating.co.in">support@auradating.co.in</a>, with escalation to the Data Protection Board of India.</li>
            <li><strong>Right to Nominate:</strong> Nominate an individual to manage your account in event of incapacity.</li>
          </ul>
        </div>
      </section>

      {/* 10. Third-Party */}
      <section id="third-party" className="subpage-section">
        <div className="subpage-section-header">
          <span className="subpage-section-num">10</span>
          <span className="subpage-section-tag">Section 10</span>
        </div>
        <h2>Third-party sharing and user choices</h2>
        <div className="subpage-prose">
          <p>
            Users are notified before third-party processing occurs. You can opt out of non-essential marketing or analytics communications by writing to <a href="mailto:support@auradating.co.in">support@auradating.co.in</a>.
          </p>
        </div>
      </section>

      {/* 11. Security */}
      <section id="security" className="subpage-section">
        <div className="subpage-section-header">
          <span className="subpage-section-num">11</span>
          <span className="subpage-section-tag">Section 11</span>
        </div>
        <h2>Security of your Personal Data</h2>
        <div className="subpage-prose">
          <p>
            We implement industry-standard AES-256 encryption in transit and at rest, tokenised authentication, and role-based access control to safeguard your sensitive information against unauthorised disclosure.
          </p>
        </div>
      </section>

      {/* 12. Children's Privacy */}
      <section id="children" className="subpage-section">
        <div className="subpage-section-header">
          <span className="subpage-section-num">12</span>
          <span className="subpage-section-tag">Section 12</span>
        </div>
        <h2>Children's privacy — Strictly 18+</h2>
        <div className="subpage-prose">
          <p>
            Aura Dating is strictly for adults aged 18 and older. We do not knowingly collect personal data from minors. Any suspected minor account is permanently deleted immediately.
          </p>
        </div>
      </section>

      {/* 13. Links */}
      <section id="links" className="subpage-section">
        <div className="subpage-section-header">
          <span className="subpage-section-num">13</span>
          <span className="subpage-section-tag">Section 13</span>
        </div>
        <h2>Links to other websites</h2>
        <div className="subpage-prose">
          <p>
            Our Service may contain links to external websites. We strongly recommend reviewing the privacy notices of any third-party websites you visit.
          </p>
        </div>
      </section>

      {/* 14. Changes */}
      <section id="changes" className="subpage-section">
        <div className="subpage-section-header">
          <span className="subpage-section-num">14</span>
          <span className="subpage-section-tag">Section 14</span>
        </div>
        <h2>Changes to this Privacy Policy</h2>
        <div className="subpage-prose">
          <p>
            We may update our Privacy Policy periodically. Notice of material updates will be provided via email, in-app notifications, and by updating the effective date on this page.
          </p>
        </div>
      </section>

      {/* 15. Contact */}
      <section id="contact" className="subpage-section">
        <div className="subpage-section-header">
          <span className="subpage-section-num">15</span>
          <span className="subpage-section-tag">Section 15</span>
        </div>
        <h2>Contact us</h2>
        <div className="subpage-prose">
          <p>
            For questions, data access requests, or grievance redressal regarding this policy, please reach out to:
          </p>
          <div className="subpage-contact-card">
            <span className="card-tag">Privacy &amp; Grievance Support</span>
            <a href="mailto:support@auradating.co.in" className="card-link">
              support@auradating.co.in
            </a>
          </div>
        </div>
      </section>
    </SubpageLayout>
  );
}
