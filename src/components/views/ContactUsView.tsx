'use client';

import React, { useState } from 'react';
import PageShell from '@/components/PageShell';
import SiteHeader from '@/components/SiteHeader';
import GlobalPresenceMap from '@/components/GlobalPresenceMap';
import SiteFooter from '@/components/SiteFooter';

interface FormErrors {
  first?: string;
  last?: string;
  email?: string;
}

export default function ContactUsView() {
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrors: FormErrors = {};

    if (!firstName.trim()) nextErrors.first = 'This field is required.';
    if (!lastName.trim()) nextErrors.last = 'This field is required.';
    const emailVal = email.trim();
    if (!emailVal) nextErrors.email = 'This field is required.';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailVal)) {
      nextErrors.email = 'Please enter a valid email address.';
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setSubmitting(true);
    setTimeout(() => {
      setSubmitting(false);
      setSubmitted(true);
    }, 450);
  };

  return (
    <PageShell bodyClass="jl-site">
      <SiteHeader />

      {/* Inner Hero */}
      <section className="jl-page-hero" style={{ padding: '56px 0' }}>
        <div className="jl-container">
          <span className="jl-eyebrow jl-eyebrow--light">Karachi Head Office · DTS Licence No. 6185</span>
          <h1 className="jl-h1 text-white">
            Contact <span className="jl-text-accent">Joyland Travel</span>
          </h1>
          <p className="jl-hero-sub mb-0">
            Speak with our Bahadurabad travel consultants for airfares, Umrah packages, visa guidance, corporate accounts,
            or bespoke holidays.
          </p>
        </div>
      </section>

      <section className="jl-section jl-section--cream">
        <div className="jl-container">
          <div className="row g-4 g-lg-5 align-items-start">
            {/* Contact Info Column */}
            <div className="col-12 col-lg-5">
              <div className="jl-pillar-card mb-4">
                <div className="d-flex align-items-center justify-content-between flex-wrap gap-2 mb-3">
                  <h2 className="jl-h3">JOYLAND TRAVEL &amp; TOURS</h2>
                  <span
                    className="px-3 py-1 fw-semibold"
                    style={{
                      borderRadius: '999px',
                      backgroundColor: '#d1fae5',
                      color: '#065f46',
                      fontSize: '12.5px',
                    }}
                  >
                    DTS Licence No. 6185
                  </span>
                </div>

                <div className="d-grid gap-3" style={{ fontSize: '15px', color: '#262262' }}>
                  <div>
                    <strong className="d-block mb-1" style={{ fontSize: '13px', color: '#525475', textTransform: 'uppercase' }}>
                      Office Address
                    </strong>
                    BALAD TRADE CENTER-II (BTC-2), 7th Floor, Office No. 701, 114 Alamgir Road, Bahadurabad, Karachi
                    74800, Pakistan.
                  </div>

                  <div>
                    <strong className="d-block mb-1" style={{ fontSize: '13px', color: '#525475', textTransform: 'uppercase' }}>
                      Phone / WhatsApp
                    </strong>
                    <a href="tel:+923343761321" style={{ color: '#27aae1', fontWeight: 600 }}>
                      0334-3761321
                    </a>{' '}
                    ·{' '}
                    <a
                      href="https://wa.me/923343761321"
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{ color: '#262262', fontWeight: 600 }}
                    >
                      WhatsApp Chat ↗
                    </a>
                  </div>

                  <div>
                    <strong className="d-block mb-1" style={{ fontSize: '13px', color: '#525475', textTransform: 'uppercase' }}>
                      Email Address
                    </strong>
                    <a href="mailto:joylandtravel@gmail.com" style={{ color: '#27aae1', fontWeight: 600 }}>
                      joylandtravel@gmail.com
                    </a>
                  </div>

                  <div className="pt-2 border-top d-flex flex-wrap gap-2">
                    <a
                      href="https://www.facebook.com/joylandtravels"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="jl-btn jl-btn--outline jl-btn--sm"
                    >
                      Facebook ↗
                    </a>
                    <a
                      href="https://www.instagram.com/joylandtravels"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="jl-btn jl-btn--outline jl-btn--sm"
                    >
                      Instagram ↗
                    </a>
                    <a
                      href="https://wa.me/923343761321"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="jl-btn jl-btn--primary jl-btn--sm"
                    >
                      WhatsApp Now ↗
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Contact Form Column */}
            <div className="col-12 col-lg-7">
              <div className="jl-pillar-card p-4 p-md-5">
                {submitted ? (
                  <div className="py-4 text-center">
                    <span className="jl-eyebrow jl-eyebrow--gold">Message Sent</span>
                    <h2 className="jl-h2 mb-2" style={{ fontSize: '28px' }}>
                      Thanks for contacting us, {firstName}!
                    </h2>
                    <p className="jl-lead mb-4">
                      We have received your message and our Karachi travel desk will be in touch with you shortly.
                    </p>
                    <button
                      type="button"
                      className="jl-btn jl-btn--primary"
                      onClick={() => {
                        setSubmitted(false);
                        setMessage('');
                      }}
                    >
                      Send Another Inquiry
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} noValidate>
                    <h2 className="jl-h3 mb-2">Send Us an Inquiry</h2>
                    <p style={{ fontSize: '14.5px', color: '#525475' }} className="mb-4">
                      Ask about group tours, Umrah packages, airfares, or visa consultation.
                    </p>

                    <div className="row g-3 mb-3">
                      <div className="col-12 col-md-6">
                        <label className="jl-field-label" htmlFor="contact-first">
                          First Name *
                        </label>
                        <input
                          id="contact-first"
                          type="text"
                          className="jl-input"
                          placeholder="First name"
                          value={firstName}
                          onChange={(e) => setFirstName(e.target.value)}
                          required
                        />
                        {errors.first && (
                          <div className="mt-1" style={{ color: '#b91c1c', fontSize: '13px' }}>
                            {errors.first}
                          </div>
                        )}
                      </div>

                      <div className="col-12 col-md-6">
                        <label className="jl-field-label" htmlFor="contact-last">
                          Last Name *
                        </label>
                        <input
                          id="contact-last"
                          type="text"
                          className="jl-input"
                          placeholder="Last name"
                          value={lastName}
                          onChange={(e) => setLastName(e.target.value)}
                          required
                        />
                        {errors.last && (
                          <div className="mt-1" style={{ color: '#b91c1c', fontSize: '13px' }}>
                            {errors.last}
                          </div>
                        )}
                      </div>
                    </div>

                    <div className="row g-3 mb-3">
                      <div className="col-12 col-md-6">
                        <label className="jl-field-label" htmlFor="contact-email">
                          Email Address *
                        </label>
                        <input
                          id="contact-email"
                          type="email"
                          className="jl-input"
                          placeholder="Email address"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          required
                        />
                        {errors.email && (
                          <div className="mt-1" style={{ color: '#b91c1c', fontSize: '13px' }}>
                            {errors.email}
                          </div>
                        )}
                      </div>

                      <div className="col-12 col-md-6">
                        <label className="jl-field-label" htmlFor="contact-phone">
                          Phone / WhatsApp
                        </label>
                        <input
                          id="contact-phone"
                          type="tel"
                          className="jl-input"
                          placeholder="Phone number"
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                        />
                      </div>
                    </div>

                    <div className="mb-4">
                      <label className="jl-field-label" htmlFor="contact-message">
                        Message
                      </label>
                      <textarea
                        id="contact-message"
                        rows={5}
                        className="jl-textarea"
                        placeholder="Tell us about your travel dates, destination, or inquiry..."
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                      />
                    </div>

                    <button type="submit" className="jl-btn jl-btn--primary w-100" disabled={submitting}>
                      {submitting ? 'Sending...' : 'Send Message →'}
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>

          <div className="jl-globe-panel mt-5">
            <div className="mb-3">
              <h2 className="jl-h3">Global Reach &amp; Regional Desks</h2>
              <p className="mb-0" style={{ fontSize: '14px', color: '#525475' }}>
                Select a region or rotate the globe to view our Karachi headquarters and international corridors.
              </p>
            </div>
            <GlobalPresenceMap />
          </div>
        </div>
      </section>

      <SiteFooter />
    </PageShell>
  );
}
