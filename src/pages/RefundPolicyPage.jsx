import React from 'react';
import { Link } from 'react-router-dom';
import SubpageLayout from '../components/SubpageLayout';

const TOC = [
  { id: 'overview', label: '1. Overview' },
  { id: 'eligibility', label: '2. Refund eligibility' },
  { id: 'non-refundable', label: '3. What is non-refundable' },
  { id: 'timelines', label: '4. Processing timelines' },
  { id: 'cancellation', label: '5. Cancelling a subscription' },
  { id: 'how-to-request', label: '6. How to raise a request' },
  { id: 'changes', label: '7. Policy changes' },
];

export default function RefundPolicyPage() {
  return (
    <SubpageLayout
      title="Refund Policy"
      eyebrow="Legal · Aura Dating"
      subtitle="Clear, fair rules for refunds and cancellations on any paid Aura Dating feature or subscription."
      badges={['7-day request window', 'Refunds to original payment method', '7 sections']}
      toc={TOC}
    >
      {/* 1. Overview */}
      <section id="overview" className="subpage-section">
        <div className="subpage-section-header">
          <span className="subpage-section-num">1</span>
          <span className="subpage-section-tag">Section 1</span>
        </div>
        <h2>Overview</h2>
        <div className="subpage-prose">
          <p>
            This Refund Policy explains when and how you can request a refund for paid features, subscriptions or in-app purchases on Aura Dating. It should be read together with our <Link to="/terms">Terms &amp; Conditions</Link>.
          </p>
          <p>
            All amounts are processed in Indian Rupees (INR) unless stated otherwise.
          </p>
        </div>
      </section>

      {/* 2. Eligibility */}
      <section id="eligibility" className="subpage-section">
        <div className="subpage-section-header">
          <span className="subpage-section-num">2</span>
          <span className="subpage-section-tag">Section 2</span>
        </div>
        <h2>When you can request a refund</h2>
        <div className="subpage-prose">
          <ul className="subpage-checklist">
            <li>You were charged more than once for the same purchase (duplicate transaction).</li>
            <li>You were charged after cancelling a subscription before its renewal date.</li>
            <li>A paid feature you purchased was not delivered or did not function due to a verified technical fault on our side.</li>
            <li>The payment was made in error and the service has not been used.</li>
          </ul>
          <div className="subpage-callout">
            <h3>7-Day Window</h3>
            <p>
              All refund requests must be raised within 7 days of the transaction date.
            </p>
          </div>
        </div>
      </section>

      {/* 3. Non-Refundable */}
      <section id="non-refundable" className="subpage-section">
        <div className="subpage-section-header">
          <span className="subpage-section-num">3</span>
          <span className="subpage-section-tag">Section 3</span>
        </div>
        <h2>What is not refundable</h2>
        <div className="subpage-prose">
          <ul className="subpage-checklist">
            <li>Subscription periods that have already been partly or fully used.</li>
            <li>Purchases where the feature has been consumed (e.g. boosts or one-time synastry reports already generated).</li>
            <li>Dissatisfaction with astrological insights, matches received, or conversation outcomes — these are guidance-based and cannot be guaranteed.</li>
            <li>Accounts terminated for breaching our Terms &amp; Conditions or community conduct rules.</li>
            <li>Free trials, promotional credits and gifted subscriptions.</li>
          </ul>
        </div>
      </section>

      {/* 4. Timelines */}
      <section id="timelines" className="subpage-section">
        <div className="subpage-section-header">
          <span className="subpage-section-num">4</span>
          <span className="subpage-section-tag">Section 4</span>
        </div>
        <h2>How long a refund takes</h2>
        <div className="subpage-prose">
          <div className="subpage-table-wrap">
            <table className="subpage-table">
              <thead>
                <tr>
                  <th>Stage</th>
                  <th>Timeline</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Acknowledgement of request</td>
                  <td>Within 2 business days</td>
                </tr>
                <tr>
                  <td>Review and decision</td>
                  <td>Within 5–7 business days</td>
                </tr>
                <tr>
                  <td>Refund initiated to original payment method</td>
                  <td>Within 3 business days of approval</td>
                </tr>
                <tr>
                  <td>Credit reflected by your bank / card issuer</td>
                  <td>5–10 business days after initiation</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* 5. Cancellation */}
      <section id="cancellation" className="subpage-section">
        <div className="subpage-section-header">
          <span className="subpage-section-num">5</span>
          <span className="subpage-section-tag">Section 5</span>
        </div>
        <h2>Cancelling a subscription</h2>
        <div className="subpage-prose">
          <p>
            You can cancel a subscription at any time from your account settings, or through the app store you purchased it from. Cancellation stops future renewals — it does not refund the current billing period, and you keep access to paid features until the period ends.
          </p>
          <div className="subpage-callout">
            <h3>App Store Purchases</h3>
            <p>
              If you subscribed via Google Play or Apple App Store, refunds are governed by that store’s policy and must be requested directly from Apple or Google.
            </p>
          </div>
        </div>
      </section>

      {/* 6. How to request */}
      <section id="how-to-request" className="subpage-section">
        <div className="subpage-section-header">
          <span className="subpage-section-num">6</span>
          <span className="subpage-section-tag">Section 6</span>
        </div>
        <h2>How to raise a refund request</h2>
        <div className="subpage-prose">
          <p>Email us with the following details and our billing team will review your case:</p>
          <ul className="subpage-checklist">
            <li>Registered email or phone number on your Aura account</li>
            <li>Transaction ID or payment reference number</li>
            <li>Date and amount of the transaction</li>
            <li>Detailed reason for the refund request</li>
          </ul>
          <div className="subpage-contact-card">
            <span className="card-tag">Billing &amp; Refund Desk</span>
            <a href="mailto:support@auradating.co.in" className="card-link">
              support@auradating.co.in
            </a>
          </div>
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
            We may update this Refund Policy periodically. The version published on this page at the time of your purchase is the one that applies to that transaction.
          </p>
        </div>
      </section>
    </SubpageLayout>
  );
}
