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
  privacy?: string;
}

export default function ContactUsView() {
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');
  const [privacyAgreed, setPrivacyAgreed] = useState(false);
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [btnHover, setBtnHover] = useState<'idle' | 'forward' | 'reverse'>('idle');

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
    if (!privacyAgreed) nextErrors.privacy = 'This field is required.';

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setSubmitting(true);
    setTimeout(() => {
      setSubmitting(false);
      setSubmitted(true);
    }, 450);
  };

  const arrowPathClass =
    btnHover === 'forward' ? 'forward' : btnHover === 'reverse' ? 'reverse' : '';

  return (
    <PageShell bodyClass="wp-singular page-template page-template-template-forms page-template-template-forms-php page page-id-156 wp-custom-logo wp-theme-columbus-travel">
      <SiteHeader />

      <section id="form" className="form-page pt-270 mb-140 pad-inline-60 ">
        <div className="container-fluid">
          <div className="row">
            <div className="col-12 col-lg-6">
              <div className="form-title">
                <h1 className="c-dark-blue text-55 font-500 line-height1-2 reveal reveal-left">Contact Us</h1>
              </div>
              <div className="form-content mt-50 text-24 c-dark-blue font-400 reveal reveal-left ">
                <div className="mb-4">
                  <div className="text-28 font-600 c-dark-blue mb-2">JOYLAND TRAVEL &amp; TOURS</div>
                  <span
                    className="d-inline-block px-3 py-1 text-14 font-600"
                    style={{
                      borderRadius: '999px',
                      backgroundColor: '#d1fae5',
                      color: '#065f46',
                    }}
                  >
                    DTS Licence No. 6185
                  </span>
                </div>
                <div className="mb-3">
                  <div className="font-600">Office Address</div>
                  <div>BALAD TRADE CENTER-II (BTC-2), 7th Floor, Office No. 701, 114 Alamgir Road, Bahadurabad, Karachi 74800, Pakistan.</div>
                </div>
                <p className="mb-3">
                  <strong>Phone / WhatsApp:</strong>{' '}
                  <a href="tel:+923343761321" style={{ color: '#27aae1', textDecoration: 'underline' }}>
                    0334-3761321
                  </a>{' '}
                  ·{' '}
                  <a href="https://wa.me/923343761321" target="_blank" rel="noopener noreferrer" style={{ color: '#27aae1' }}>
                    WhatsApp ↗
                  </a>
                </p>
                <p className="mb-3">
                  <strong>Email:</strong>{' '}
                  <a href="mailto:joylandtravel@gmail.com" style={{ color: '#27aae1' }}>
                    joylandtravel@gmail.com
                  </a>
                </p>
                <p className="mb-2">
                  <strong>Facebook:</strong>{' '}
                  <a href="https://www.facebook.com/joylandtravels" target="_blank" rel="noopener noreferrer" style={{ color: '#27aae1' }}>
                    facebook.com/joylandtravels ↗
                  </a>
                </p>
                <p className="mb-0">
                  <strong>Instagram:</strong>{' '}
                  <a href="https://www.instagram.com/joylandtravels" target="_blank" rel="noopener noreferrer" style={{ color: '#27aae1' }}>
                    instagram.com/joylandtravels ↗
                  </a>
                </p>
                <div style={{ height: '20px' }} aria-hidden="true" className="wp-block-spacer" />
              </div>
            </div>

            <div className="col-12 col-lg-6">
              <div className="form-content mt-50 text-28 c-dark-blue reveal reveal-right">
                <div className="wpforms-container wpforms-embed-8bed116d wpforms-render-modern" id="wpforms-209">
                  {submitted ? (
                    <div className="wpforms-confirmation-container-full wpforms-confirmation-scroll" id="wpforms-confirmation-209">
                      <p>Thanks for contacting us! We will be in touch with you shortly.</p>
                    </div>
                  ) : (
                    <form
                      id="wpforms-form-209"
                      className="wpforms-validate wpforms-form wpforms-ajax-form"
                      data-formid="209"
                      method="post"
                      action="#"
                      noValidate
                      onSubmit={handleSubmit}
                    >
                      <div className="wpforms-field-container">
                        <div id="wpforms-209-field_1-container" className="wpforms-field wpforms-field-text" data-field-type="text" data-field-id="1">
                          <label className="wpforms-field-label" htmlFor="wpforms-209-field_1" aria-hidden="true">
                            * Checkboxes name
                          </label>
                          <input
                            type="text"
                            id="wpforms-209-field_1"
                            className="wpforms-field-medium"
                            name="wpforms[fields][1]"
                            tabIndex={-1}
                            aria-hidden="true"
                          />
                        </div>

                        <div id="wpforms-209-field_7-container" className="wpforms-field wpforms-field-layout" data-field-type="layout" data-field-id="7">
                          <div className="wpforms-field-layout-rows wpforms-field-large">
                            <div className="wpforms-layout-row">
                              <div className="wpforms-layout-column wpforms-layout-column-50">
                                <div id="wpforms-209-field_6-container" className="wpforms-field wpforms-field-name" data-field-type="name" data-field-id="6">
                                  <label className="wpforms-field-label" htmlFor="wpforms-209-field_6">
                                    First name <span className="wpforms-required-label" aria-hidden="true">*</span>
                                  </label>
                                  <input
                                    type="text"
                                    id="wpforms-209-field_6"
                                    className={`wpforms-field-small wpforms-field-required${errors.first ? ' wpforms-error' : ''}`}
                                    name="wpforms[fields][6]"
                                    placeholder="First name "
                                    aria-invalid={errors.first ? 'true' : undefined}
                                    value={firstName}
                                    onChange={(e) => setFirstName(e.target.value)}
                                    required
                                  />
                                  {errors.first && <em className="wpforms-error">{errors.first}</em>}
                                </div>
                              </div>
                              <div className="wpforms-layout-column wpforms-layout-column-50">
                                <div id="wpforms-209-field_2-container" className="wpforms-field wpforms-field-name" data-field-type="name" data-field-id="2">
                                  <label className="wpforms-field-label" htmlFor="wpforms-209-field_2">
                                    Last name <span className="wpforms-required-label" aria-hidden="true">*</span>
                                  </label>
                                  <input
                                    type="text"
                                    id="wpforms-209-field_2"
                                    className={`wpforms-field-small wpforms-field-required${errors.last ? ' wpforms-error' : ''}`}
                                    name="wpforms[fields][2]"
                                    placeholder="Last name "
                                    aria-invalid={errors.last ? 'true' : undefined}
                                    value={lastName}
                                    onChange={(e) => setLastName(e.target.value)}
                                    required
                                  />
                                  {errors.last && <em className="wpforms-error">{errors.last}</em>}
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>

                        <div
                          id="wpforms-209-field_9-container"
                          className="wpforms-field wpforms-field-text"
                          data-field-type="text"
                          data-field-id="9"
                          style={{
                            position: 'absolute',
                            overflow: 'hidden',
                            display: 'inline',
                            height: '1px',
                            width: '1px',
                            zIndex: -1000,
                            padding: 0,
                          }}
                        >
                          <label className="wpforms-field-label" htmlFor="wpforms-209-field_9" aria-hidden="true" style={{ counterIncrement: 'none' }} />
                          <input
                            type="text"
                            id="wpforms-209-field_9"
                            className="wpforms-field-medium"
                            name="wpforms[fields][9]"
                            aria-hidden="true"
                            style={{ visibility: 'hidden' }}
                            tabIndex={-1}
                          />
                        </div>

                        <div id="wpforms-209-field_4-container" className="wpforms-field wpforms-field-email" data-field-type="email" data-field-id="4">
                          <label className="wpforms-field-label" htmlFor="wpforms-209-field_4">
                            Email address <span className="wpforms-required-label" aria-hidden="true">*</span>
                          </label>
                          <input
                            type="email"
                            id="wpforms-209-field_4"
                            className={`wpforms-field-large wpforms-field-required${errors.email ? ' wpforms-error' : ''}`}
                            name="wpforms[fields][4]"
                            placeholder="Email address "
                            spellCheck={false}
                            aria-invalid={errors.email ? 'true' : undefined}
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                          />
                          {errors.email && <em className="wpforms-error">{errors.email}</em>}
                        </div>

                        <div id="wpforms-209-field_3-container" className="wpforms-field wpforms-field-phone" data-field-type="phone" data-field-id="3">
                          <label className="wpforms-field-label" htmlFor="wpforms-209-field_3">
                            Phone Number
                          </label>
                          <input
                            type="tel"
                            id="wpforms-209-field_3"
                            className="wpforms-field-large"
                            name="wpforms[fields][3]"
                            placeholder="Phone Number"
                            aria-label="Phone Number"
                            value={phone}
                            onChange={(e) => setPhone(e.target.value)}
                          />
                        </div>

                        <div id="wpforms-209-field_5-container" className="wpforms-field wpforms-field-textarea" data-field-type="textarea" data-field-id="5">
                          <label className="wpforms-field-label" htmlFor="wpforms-209-field_5">
                            Message
                          </label>
                          <textarea
                            id="wpforms-209-field_5"
                            className="wpforms-field-medium"
                            name="wpforms[fields][5]"
                            placeholder="Ask us anything!"
                            value={message}
                            onChange={(e) => setMessage(e.target.value)}
                          />
                        </div>

                        <div id="wpforms-209-field_8-container" className="wpforms-field wpforms-field-checkbox" data-field-type="checkbox" data-field-id="8">
                          <fieldset>
                            <legend className="wpforms-field-label wpforms-label-hide" aria-hidden="false">
                              Checkboxes <span className="wpforms-required-label" aria-hidden="true">*</span>
                            </legend>
                            <ul id="wpforms-209-field_8" className="wpforms-field-required">
                              <li className="choice-1 depth-1">
                                <input
                                  type="checkbox"
                                  id="wpforms-209-field_8_1"
                                  name="wpforms[fields][8][]"
                                  className={errors.privacy ? 'wpforms-error' : undefined}
                                  aria-invalid={errors.privacy ? 'true' : undefined}
                                  value="I agree with the Privacy Policy."
                                  checked={privacyAgreed}
                                  onChange={(e) => setPrivacyAgreed(e.target.checked)}
                                  required
                                />
                                <label className="wpforms-field-label-inline" htmlFor="wpforms-209-field_8_1">
                                  I agree with the{' '}
                                  <a href="https://columbus-travel.com/privacy-policy/" target="_blank" rel="noopener noreferrer">
                                    Privacy Policy
                                  </a>
                                  .
                                </label>
                              </li>
                            </ul>
                          </fieldset>
                          {errors.privacy && <em className="wpforms-error">{errors.privacy}</em>}
                        </div>
                      </div>

                      <div className="wpforms-submit-container">
                        <div className="button-wrapper">
                          <button
                            type="submit"
                            name="wpforms[submit]"
                            id="wpforms-submit-209"
                            className="wpforms-submit text-end"
                            data-alt-text="Sending..."
                            data-submit-text="Submit"
                            aria-live="assertive"
                            value="wpforms-submit"
                            disabled={submitting}
                            onMouseEnter={() => setBtnHover('forward')}
                            onMouseLeave={() => setBtnHover('reverse')}
                          >
                            {submitting ? 'Sending...' : 'Submit'}
                          </button>
                          <svg className="" width="47" height="47" viewBox="0 0 47 47" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <circle opacity="0.8" cx="23.2569" cy="23.4587" r="23.2594" fill="" />
                            <mask id="mask0_589_860_submit" style={{ maskType: 'alpha' }} maskUnits="userSpaceOnUse" x="-1" y="0" width="48" height="47">
                              <circle cx="23.2569" cy="23.4587" r="23.2594" fill="#fff" />
                            </mask>
                            <g mask="url(#mask0_589_860_submit)">
                              <path
                                className={arrowPathClass}
                                d="M12.0702 33.1173C12.0754 32.9698 12.1398 32.8323 12.2475 32.7331L31.9692 13.7866L24.3096 13.6331C24.1576 13.6322 24.0112 13.5698 23.9055 13.4597C23.7997 13.3496 23.7432 13.2009 23.7485 13.049C23.7613 12.7386 24.0218 12.4949 24.3322 12.5055L33.267 12.6846C33.3288 12.6748 33.3927 12.6761 33.4542 12.6884L33.9166 12.6976L33.9073 13.1623C33.9171 13.2242 33.9159 13.2859 33.9036 13.3473L33.7245 22.2821C33.7226 22.4847 33.6131 22.672 33.4349 22.772C33.2566 22.8698 33.0408 22.8654 32.8667 22.7606C32.6926 22.6536 32.5906 22.462 32.5969 22.2595L32.7505 14.5998L13.0288 33.5463C12.8625 33.7104 12.6148 33.7539 12.403 33.6593C12.189 33.5647 12.0567 33.3505 12.0702 33.1173Z"
                                fill="#262262"
                              />
                              <path
                                className={arrowPathClass}
                                d="M-16.3581 59.8224C-16.353 59.6748 -16.2885 59.5373 -16.1808 59.4382L3.54089 40.4917L-4.11874 40.3381C-4.27074 40.3373 -4.41711 40.2749 -4.52286 40.1648C-4.62861 40.0547 -4.68511 39.906 -4.67986 39.7541C-4.66703 39.4437 -4.40657 39.1999 -4.09613 39.2106L4.83863 39.3897C4.90051 39.3799 4.96438 39.3812 5.02583 39.3934L5.48831 39.4027L5.47899 39.8674C5.48877 39.9293 5.48753 39.9909 5.47529 40.0524L5.29616 48.9871C5.2943 49.1898 5.1848 49.3771 5.00654 49.4771C4.82832 49.5748 4.61249 49.5705 4.43834 49.4657C4.26423 49.3586 4.16232 49.1671 4.16858 48.9645L4.32214 41.3049L-15.3995 60.2514C-15.5659 60.4155 -15.8135 60.459 -16.0253 60.3644C-16.2393 60.2698 -16.3716 60.0556 -16.3581 59.8224Z"
                                fill="#262262"
                              />
                            </g>
                          </svg>
                        </div>
                        <img
                          src="/assets/images/submit-spin.svg"
                          className="wpforms-submit-spinner"
                          style={{ display: submitting ? 'inline-block' : 'none' }}
                          width={26}
                          height={26}
                          alt="Loading"
                        />
                      </div>
                    </form>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <GlobalPresenceMap />

      <SiteFooter backgroundImage="/assets/images/services/footer-services-bg.png" />
    </PageShell>
  );
}
