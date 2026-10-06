import React from 'react';
import { Link } from 'react-router-dom';
import SubpageLayout from '../components/SubpageLayout';

const TOC = [
  { id: 'commitment', label: '1. Zero tolerance policy' },
  { id: 'age-verification', label: '2. Keeping minors off Aura' },
  { id: 'prohibited', label: '3. Prohibited content & conduct' },
  { id: 'no-child-data', label: '4. Children’s data protection' },
  { id: 'reporting', label: '5. Reporting a concern' },
  { id: 'enforcement', label: '6. Violations & law enforcement' },
  { id: 'changes', label: '7. Policy changes' },
];

export default function ChildPolicyPage() {
  return (
    <SubpageLayout
      title="Child Protection Policy"
      eyebrow="Legal · Aura Dating"
      subtitle="Aura is strictly built for adults aged 18 and older. This policy sets out our zero-tolerance stance on child endangerment and exactly how we act on it."
      badges={['Zero tolerance', 'Strictly 18+', 'Emergency escalation protocol']}
      toc={TOC}
    >
      {/* 1. Commitment */}
      <section id="commitment" className="subpage-section">
        <div className="subpage-section-header">
          <span className="subpage-section-num">1</span>
          <span className="subpage-section-tag">Section 1</span>
        </div>
        <h2>Zero tolerance for child endangerment</h2>
        <div className="subpage-prose">
          <p>
            Aura Dating is an adults-only service. We have a zero-tolerance policy towards child sexual abuse material (CSAM), child endangerment, grooming, and any attempt by a minor to access the platform.
          </p>
          <div className="subpage-callout">
            <h3>Strictly 18+</h3>
            <p>
              Nobody under the age of 18 is permitted to create an account, join the waitlist, or use any part of the Services.
            </p>
          </div>
        </div>
      </section>

      {/* 2. Verification */}
      <section id="age-verification" className="subpage-section">
        <div className="subpage-section-header">
          <span className="subpage-section-num">2</span>
          <span className="subpage-section-tag">Section 2</span>
        </div>
        <h2>How we keep minors off Aura</h2>
        <div className="subpage-prose">
          <ul className="subpage-checklist">
            <li>Date of birth is mandatory at sign-up; anyone under 18 is blocked from registering.</li>
            <li>Because astrological insights require birth details, mismatched or suspicious age data is automatically flagged for review.</li>
            <li>We may request government-issued photo ID verification where an account is suspected of belonging to a minor.</li>
            <li>Accounts confirmed or reasonably suspected to belong to a minor are terminated and their data deleted immediately.</li>
          </ul>
        </div>
      </section>

      {/* 3. Prohibited conduct */}
      <section id="prohibited" className="subpage-section">
        <div className="subpage-section-header">
          <span className="subpage-section-num">3</span>
          <span className="subpage-section-tag">Section 3</span>
        </div>
        <h2>Prohibited content and behaviour</h2>
        <div className="subpage-prose">
          <ul className="subpage-checklist">
            <li>Uploading, sharing, requesting or linking to child sexual abuse material (CSAM) in any form.</li>
            <li>Sexualised depictions of minors, including drawn, edited, or AI-generated imagery.</li>
            <li>Grooming, solicitation of a minor, or attempting to arrange contact with a minor.</li>
            <li>Using images of children in profile photos in a sexualised or misleading manner.</li>
            <li>Facilitating child trafficking, exploitation or abuse of any kind.</li>
          </ul>
          <p style={{ marginTop: 20, color: 'var(--color-terracotta)', fontWeight: 500 }}>
            Violations result in immediate and permanent account termination, preservation of evidence, and reporting to law enforcement authorities.
          </p>
        </div>
      </section>

      {/* 4. Children data */}
      <section id="no-child-data" className="subpage-section">
        <div className="subpage-section-header">
          <span className="subpage-section-num">4</span>
          <span className="subpage-section-tag">Section 4</span>
        </div>
        <h2>We do not knowingly collect children’s data</h2>
        <div className="subpage-prose">
          <p>
            We do not knowingly collect personal data from anyone under 18. If we learn that we have collected such data, we delete it promptly. Parents or guardians who believe a child has provided us with personal information should contact us immediately — see our <Link to="/privacy">Privacy Policy</Link> for details on data handling and deletion.
          </p>
        </div>
      </section>

      {/* 5. Reporting */}
      <section id="reporting" className="subpage-section">
        <div className="subpage-section-header">
          <span className="subpage-section-num">5</span>
          <span className="subpage-section-tag">Section 5</span>
        </div>
        <h2>How to report a concern</h2>
        <div className="subpage-prose">
          <p>
            If you encounter a suspected minor, suspected grooming, or any child-safety concern on Aura, report it immediately using the in-app report option or by emailing us. Include profile details, screenshots and any relevant context.
          </p>
          <div className="subpage-contact-card">
            <span className="card-tag">Emergency Safety Desk</span>
            <a href="mailto:support@auradating.co.in" className="card-link">
              support@auradating.co.in
            </a>
          </div>
          <div className="subpage-callout" style={{ marginTop: 24 }}>
            <h3>Immediate Danger</h3>
            <p>
              Reports involving child safety are prioritised and reviewed by our team as an emergency. If a child is in immediate danger, contact your local police, or in India call the national child helpline <strong>1098</strong>.
            </p>
          </div>
        </div>
      </section>

      {/* 6. Enforcement */}
      <section id="enforcement" className="subpage-section">
        <div className="subpage-section-header">
          <span className="subpage-section-num">6</span>
          <span className="subpage-section-tag">Section 6</span>
        </div>
        <h2>What we do when we find a violation</h2>
        <div className="subpage-prose">
          <ul className="subpage-checklist">
            <li>Immediate suspension and permanent removal of the account.</li>
            <li>Preservation of account data and content as evidence.</li>
            <li>Reporting to the appropriate law-enforcement authorities and child-protection agencies.</li>
            <li>Blocking of associated devices, payment identifiers and contact details from re-registering.</li>
            <li>Full cooperation with lawful requests from investigating authorities.</li>
          </ul>
        </div>
      </section>

      {/* 7. Changes */}
      <section id="changes" className="subpage-section">
        <div className="subpage-section-header">
          <span className="subpage-section-num">7</span>
          <span className="subpage-section-tag">Section 7</span>
        </div>
        <h2>Changes to this policy</h2>
        <div className="subpage-prose">
          <p>
            We review this policy regularly and may update it to reflect new safety practices, product changes or legal requirements. The latest version always appears on this page.
          </p>
        </div>
      </section>
    </SubpageLayout>
  );
}
