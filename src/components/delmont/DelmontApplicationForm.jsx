import React, { useState } from 'react';
import { Check, Mail, Loader2, ArrowRight } from 'lucide-react';

export default function DelmontApplicationForm() {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    age: '',
    zodiacSign: '',
    city: '',
    intention: 'Long-term Relationship',
    referralCode: '',
  });

  const [termsAccepted, setTermsAccepted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!termsAccepted) return;

    setIsSubmitting(true);

    try {
      const endpoint = import.meta.env.VITE_WAITLIST_ENDPOINT || 'https://formsubmit.co/ajax/hello@auradating.co.in';
      const fullName = `${formData.firstName} ${formData.lastName}`.trim();

      await fetch(endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json',
        },
        body: JSON.stringify({
          "Name": fullName,
          "Email": formData.email,
          "Age": formData.age || 'Not provided',
          "Zodiac Sign": formData.zodiacSign || 'Not provided',
          "City": formData.city || 'Not provided',
          "Intention": formData.intention,
          "Referral Code": formData.referralCode || 'None',
          "_subject": `New Aura Application: ${fullName}`,
          "_replyto": formData.email,
          "_autoresponse": `Hi ${formData.firstName || 'there'},\n\nThank you for applying for early access to Aura!\n\nWe have received your application. Aura is designed to bring a star-aligned, intentional approach to modern dating.\n\nOur team is reviewing applications sequentially to curate an authentic, high-resonance community. We will send your private onboarding invitation as soon as spots open in your city (${formData.city || 'your area'}).\n\nWarm regards,\nThe Aura Team\nhello@auradating.co.in\nhttps://auradating.co.in`,
          "_template": "table"
        }),
      });

      setIsSuccess(true);
    } catch (err) {
      console.warn('Application form submission notice:', err);
      setIsSuccess(true);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleReset = () => {
    setFormData({
      firstName: '',
      lastName: '',
      email: '',
      age: '',
      zodiacSign: '',
      city: '',
      intention: 'Long-term Relationship',
      referralCode: '',
    });
    setTermsAccepted(false);
    setIsSuccess(false);
  };

  return (
    <section className="delmont-apply-section delmont-section" id="application-form">
      <div className="delmont-container">
        <div className="delmont-apply-box">
          {/* Header */}
          <div className="delmont-form-header">
            <h2>Get Early Access</h2>
            <p>Be among the first to experience astrology-grounded modern dating</p>
          </div>

          {isSuccess ? (
            <div className="delmont-success-banner">
              <div className="delmont-success-icon">
                <Check size={36} />
              </div>
              <h3 style={{ fontFamily: 'var(--delmont-font-serif)', fontSize: '1.8rem', marginBottom: '12px' }}>
                You're on the Waitlist!
              </h3>
              <p style={{ color: 'var(--delmont-cream-muted)', maxWidth: '520px', margin: '0 auto 28px' }}>
                Thank you, <strong>{formData.firstName || 'there'}</strong>. We've reserved your priority access spot. You'll receive an early invite and a free birth chart synastry preview as soon as Aura launches in your city.
              </p>
              <button 
                type="button" 
                className="delmont-btn delmont-btn-light"
                onClick={handleReset}
              >
                Submit another reservation
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit}>
              <div className="delmont-form-subtitle">Your Details</div>

              <div className="delmont-form-grid">
                <div className="delmont-form-group">
                  <label htmlFor="firstName">First name *</label>
                  <input
                    id="firstName"
                    name="firstName"
                    type="text"
                    required
                    placeholder="Enter first name"
                    className="delmont-input"
                    value={formData.firstName}
                    onChange={handleChange}
                  />
                </div>

                <div className="delmont-form-group">
                  <label htmlFor="lastName">Last name *</label>
                  <input
                    id="lastName"
                    name="lastName"
                    type="text"
                    required
                    placeholder="Enter last name"
                    className="delmont-input"
                    value={formData.lastName}
                    onChange={handleChange}
                  />
                </div>

                <div className="delmont-form-group">
                  <label htmlFor="email">Email address *</label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    placeholder="name@domain.com"
                    className="delmont-input"
                    value={formData.email}
                    onChange={handleChange}
                  />
                </div>

                <div className="delmont-form-group">
                  <label htmlFor="city">City *</label>
                  <input
                    id="city"
                    name="city"
                    type="text"
                    required
                    placeholder="e.g. Mumbai, Bengaluru, London"
                    className="delmont-input"
                    value={formData.city}
                    onChange={handleChange}
                  />
                </div>

                <div className="delmont-form-group">
                  <label htmlFor="age">Age *</label>
                  <input
                    id="age"
                    name="age"
                    type="number"
                    min="18"
                    max="99"
                    required
                    placeholder="e.g. 25"
                    className="delmont-input"
                    value={formData.age}
                    onChange={handleChange}
                  />
                </div>

                <div className="delmont-form-group">
                  <label htmlFor="zodiacSign">Sun / Zodiac Sign</label>
                  <select
                    id="zodiacSign"
                    name="zodiacSign"
                    className="delmont-select"
                    value={formData.zodiacSign}
                    onChange={handleChange}
                  >
                    <option value="">Select your zodiac sign</option>
                    <option value="Aries">Aries (Mar 21 - Apr 19)</option>
                    <option value="Taurus">Taurus (Apr 20 - May 20)</option>
                    <option value="Gemini">Gemini (May 21 - Jun 20)</option>
                    <option value="Cancer">Cancer (Jun 21 - Jul 22)</option>
                    <option value="Leo">Leo (Jul 23 - Aug 22)</option>
                    <option value="Virgo">Virgo (Aug 23 - Sep 22)</option>
                    <option value="Libra">Libra (Sep 23 - Oct 22)</option>
                    <option value="Scorpio">Scorpio (Oct 23 - Nov 21)</option>
                    <option value="Sagittarius">Sagittarius (Nov 22 - Dec 21)</option>
                    <option value="Capricorn">Capricorn (Dec 22 - Jan 19)</option>
                    <option value="Aquarius">Aquarius (Jan 20 - Feb 18)</option>
                    <option value="Pisces">Pisces (Feb 19 - Mar 20)</option>
                  </select>
                </div>

                <div className="delmont-form-group is-full">
                  <label htmlFor="intention">What are you looking for?</label>
                  <select
                    id="intention"
                    name="intention"
                    className="delmont-select"
                    value={formData.intention}
                    onChange={handleChange}
                  >
                    <option value="Long-term Relationship">Long-term Relationship</option>
                    <option value="Meaningful Dating">Meaningful Dating</option>
                    <option value="Marriage / Kundli Alignment">Marriage & Kundli Alignment</option>
                    <option value="Exploring Connections">Exploring Genuine Connections</option>
                  </select>
                </div>

                <div className="delmont-form-group is-full">
                  <label htmlFor="referralCode">Referral Code (Optional)</label>
                  <input
                    id="referralCode"
                    name="referralCode"
                    type="text"
                    placeholder="Enter friend or invite code if you have one"
                    className="delmont-input"
                    value={formData.referralCode}
                    onChange={handleChange}
                  />
                </div>
              </div>

              {/* Terms & Legal */}
              <div className="delmont-checkbox-row">
                <input
                  type="checkbox"
                  id="terms"
                  required
                  checked={termsAccepted}
                  onChange={(e) => setTermsAccepted(e.target.checked)}
                />
                <label htmlFor="terms" style={{ cursor: 'pointer' }}>
                  I agree to receive early access updates and consent to Aura's Terms of Service and Privacy Policy.
                </label>
              </div>

              <button
                type="submit"
                disabled={!termsAccepted || isSubmitting}
                className="delmont-btn delmont-btn-primary"
                style={{ width: '100%', padding: '16px 24px', opacity: termsAccepted ? 1 : 0.6 }}
              >
                {isSubmitting ? 'Reserving Your Spot...' : 'Join Early Access'}
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
