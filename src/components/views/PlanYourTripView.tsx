'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import PageShell from '@/components/PageShell';
import SiteHeader from '@/components/SiteHeader';
import SiteFooter from '@/components/SiteFooter';
import type { Booking, BookingType, TravelPackage } from '@/types/travel';

interface PlanYourTripViewProps {
  packages: TravelPackage[];
  initialPackageId?: string;
  initialOption?: string;
}

const SERVICE_OPTIONS = ['Executive Travel', 'Flights', 'Hotels', 'Logistics', 'Tailor-Made Trip'];

export default function PlanYourTripView({
  packages,
  initialPackageId,
  initialOption,
}: PlanYourTripViewProps) {
  const matchedInitialPkg = packages.find((p) => p.id === initialPackageId) || packages[0] || null;
  const startAsPackage = Boolean(initialPackageId && matchedInitialPkg) || initialOption === 'Travel Package' || packages.length > 0;

  const [tab, setTab] = useState<'book' | 'lookup'>('book');
  const [bookingType, setBookingType] = useState<BookingType>(startAsPackage ? 'travel-package' : 'custom-trip');
  const [selectedPkgId, setSelectedPkgId] = useState<string>(matchedInitialPkg?.id || '');
  const [serviceOption, setServiceOption] = useState<string>(
    initialOption && initialOption !== 'Travel Package' ? initialOption : 'Executive Travel'
  );
  const [departureDate, setDepartureDate] = useState<string>(matchedInitialPkg?.departures[0] || '');
  const [adults, setAdults] = useState<number>(2);
  const [children, setChildren] = useState<number>(0);
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [company, setCompany] = useState('');
  const [notes, setNotes] = useState('');
  const [privacyAgreed, setPrivacyAgreed] = useState(false);

  const [submitting, setSubmitting] = useState(false);
  const [formError, setFormError] = useState('');
  const [confirmedBooking, setConfirmedBooking] = useState<Booking | null>(null);
  const [btnHover, setBtnHover] = useState<'idle' | 'forward' | 'reverse'>('idle');

  // Lookup state
  const [lookupRef, setLookupRef] = useState('');
  const [lookupEmail, setLookupEmail] = useState('');
  const [lookupLoading, setLookupLoading] = useState(false);
  const [lookupError, setLookupError] = useState('');
  const [lookupResult, setLookupResult] = useState<Booking | null>(null);

  const selectedPackage = useMemo(
    () => packages.find((p) => p.id === selectedPkgId) || null,
    [packages, selectedPkgId]
  );

  const handlePackageChange = (nextId: string) => {
    setSelectedPkgId(nextId);
    const pkg = packages.find((p) => p.id === nextId);
    if (pkg && pkg.departures.length > 0) {
      setDepartureDate(pkg.departures[0]);
    }
  };

  const handleBookingSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError('');

    if (!firstName.trim() || !lastName.trim() || !email.trim() || !phone.trim() || !departureDate.trim()) {
      setFormError('Please fill in all required fields marked with *.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setFormError('Please enter a valid email address.');
      return;
    }
    if (!privacyAgreed) {
      setFormError('Please agree with the Privacy Policy to continue.');
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch('/api/bookings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          bookingType,
          packageId: bookingType === 'travel-package' ? selectedPkgId : null,
          serviceOption: bookingType === 'travel-package' ? 'Travel Package' : serviceOption,
          departureDate,
          adults,
          children,
          firstName,
          lastName,
          email,
          phone,
          company,
          notes,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setFormError(data.error || 'Could not save your booking. Please try again.');
        return;
      }
      setConfirmedBooking(data.booking);
      setLookupRef(data.booking.bookingRef);
      setLookupEmail(data.booking.email);
    } catch {
      setFormError('Network error while submitting your booking. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleLookup = async (e: React.FormEvent) => {
    e.preventDefault();
    setLookupError('');
    setLookupResult(null);
    if (!lookupRef.trim() || !lookupEmail.trim()) {
      setLookupError('Enter both your Booking Reference and Email Address.');
      return;
    }
    setLookupLoading(true);
    try {
      const res = await fetch(
        `/api/bookings?ref=${encodeURIComponent(lookupRef.trim())}&email=${encodeURIComponent(lookupEmail.trim())}`
      );
      const data = await res.json();
      if (!res.ok) {
        setLookupError(data.error || 'Booking not found.');
        return;
      }
      setLookupResult(data.booking);
    } catch {
      setLookupError('Unable to check booking status right now.');
    } finally {
      setLookupLoading(false);
    }
  };

  const arrowPathClass =
    btnHover === 'forward' ? 'forward' : btnHover === 'reverse' ? 'reverse' : '';

  const estimatedTotal =
    bookingType === 'travel-package' && selectedPackage && typeof selectedPackage.pricePerPerson === 'number'
      ? selectedPackage.pricePerPerson * (Math.max(1, adults) + Math.max(0, children))
      : null;

  return (
    <PageShell bodyClass="wp-singular page-template page-template-template-forms page-template-template-forms-php page page-id-470 wp-custom-logo wp-theme-columbus-travel">
      <SiteHeader showPlanYourTrip={false} />

      <section id="form" className="form-page pt-270 mb-140 pad-inline-60">
        <div className="container-fluid">
          <div className="row justify-content-between">
            <div className="col-12 col-lg-5 mb-5 mb-lg-0">
              <div className="form-title">
                <h1 className="c-dark-blue text-55 font-500 line-height1-2 reveal reveal-left">Plan Your Trip</h1>
              </div>

              <div className="form-content mt-4 text-22 c-dark-blue font-400 reveal reveal-left">
                <p>
                  Reserve a curated travel package or request a custom itinerary for{' '}
                  <span style={{ color: '#27aae1' }}>maritime, corporate, or leisure travel</span>.
                </p>
              </div>

              {bookingType === 'travel-package' && selectedPackage && tab === 'book' && (
                <div
                  className="mt-4 p-4 bg-white border"
                  style={{ borderRadius: '20px', borderColor: 'rgba(38,34,98,0.14)' }}
                >
                  <div className="d-flex gap-3 align-items-center mb-3">
                    <img
                      src={selectedPackage.imageUrl}
                      alt={selectedPackage.title}
                      width={110}
                      height={74}
                      style={{ objectFit: 'cover', borderRadius: '12px' }}
                    />
                    <div>
                      <div className="text-14 font-600 c-light-blue">{selectedPackage.orderNumber} · {selectedPackage.category}</div>
                      <h2 className="text-20 font-600 c-dark-blue mb-1">{selectedPackage.title}</h2>
                      <div className="text-14 c-dark-blue opacity-75">
                        {selectedPackage.destination} · {selectedPackage.duration}
                      </div>
                    </div>
                  </div>
                  <p className="text-14 c-dark-blue mb-3 line-height1-5">{selectedPackage.description}</p>
                  <div className="d-flex flex-wrap justify-content-between align-items-center pt-3 border-top text-14 c-dark-blue">
                    <span>
                      <strong>Physical Level:</strong> {selectedPackage.physicalLevel}
                    </span>
                    <span className="font-600" style={{ color: '#27aae1' }}>
                      {typeof selectedPackage.pricePerPerson === 'number'
                        ? `€${selectedPackage.pricePerPerson.toLocaleString()} / person`
                        : 'Price on Request'}
                    </span>
                  </div>
                  {estimatedTotal !== null && (
                    <div className="mt-2 pt-2 border-top d-flex justify-content-between align-items-center text-16 font-600 c-dark-blue">
                      <span>Estimated Total ({adults + children} guests):</span>
                      <span>€{estimatedTotal.toLocaleString()}</span>
                    </div>
                  )}
                </div>
              )}

              <div className="mt-4 pt-3 text-16 c-dark-blue">
                <p className="mb-1">Need direct assistance? (JOYLAND TRAVEL &amp; TOURS · DTS Licence No. 6185)</p>
                <a href="mailto:joylandtravel@gmail.com" style={{ color: '#27aae1' }}>
                  joylandtravel@gmail.com
                </a>{' '}
                ·{' '}
                <a href="tel:+923343761321" className="c-dark-blue">
                  0334-3761321
                </a>{' '}
                ·{' '}
                <a href="https://wa.me/923343761321" target="_blank" rel="noopener noreferrer" style={{ color: '#27aae1' }}>
                  WhatsApp
                </a>
              </div>
            </div>

            <div className="col-12 col-lg-6">
              <div className="d-flex gap-2 mb-4 flex-wrap">
                <button
                  type="button"
                  onClick={() => setTab('book')}
                  className="px-4 py-2 border-0 text-16 font-500"
                  style={{
                    borderRadius: '999px',
                    backgroundColor: tab === 'book' ? '#262262' : '#fff',
                    color: tab === 'book' ? '#fff' : '#262262',
                    border: '1px solid rgba(38,34,98,0.2)',
                  }}
                >
                  New Booking / Request
                </button>
                <button
                  type="button"
                  onClick={() => setTab('lookup')}
                  className="px-4 py-2 border-0 text-16 font-500"
                  style={{
                    borderRadius: '999px',
                    backgroundColor: tab === 'lookup' ? '#262262' : '#fff',
                    color: tab === 'lookup' ? '#fff' : '#262262',
                    border: '1px solid rgba(38,34,98,0.2)',
                  }}
                >
                  Track Booking Status
                </button>
              </div>

              {tab === 'book' ? (
                <div className="wpforms-container wpforms-render-modern" id="wpforms-209">
                  {confirmedBooking ? (
                    <div
                      id="booking-confirmation-card"
                      className="p-4 p-lg-5 bg-white"
                      style={{ borderRadius: '24px', border: '1px solid rgba(38,34,98,0.15)' }}
                    >
                      <div className="text-14 font-600 text-uppercase mb-2" style={{ color: '#379eda' }}>
                        Booking Received
                      </div>
                      <h2 className="text-30 font-600 c-dark-blue mb-3">Thank you, {confirmedBooking.firstName}!</h2>
                      <p className="text-16 c-dark-blue mb-4">
                        Your reservation request has been recorded. Our travel consultants will confirm availability shortly.
                      </p>
                      <div className="p-3 mb-4" style={{ background: '#fef8ed', borderRadius: '14px' }}>
                        <div className="text-14 c-dark-blue">Booking Reference</div>
                        <div className="text-24 font-600 c-dark-blue" data-testid="booking-ref">
                          {confirmedBooking.bookingRef}
                        </div>
                        <div className="text-14 mt-2 c-dark-blue">
                          <strong>Trip:</strong> {confirmedBooking.packageTitle}
                          <br />
                          <strong>Departure:</strong> {confirmedBooking.departureDate}
                          <br />
                          <strong>Guests:</strong> {confirmedBooking.adults} Adults, {confirmedBooking.children} Children
                          <br />
                          <strong>Status:</strong> <span className="text-uppercase font-600">{confirmedBooking.status}</span>
                        </div>
                      </div>
                      <div className="d-flex flex-wrap gap-3">
                        <button
                          type="button"
                          onClick={() => {
                            setTab('lookup');
                            setLookupResult(confirmedBooking);
                          }}
                          className="px-4 py-2 border-0 text-16 font-500"
                          style={{ borderRadius: '999px', backgroundColor: '#379eda', color: '#262262' }}
                        >
                          Track This Booking
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            setConfirmedBooking(null);
                            setNotes('');
                          }}
                          className="px-4 py-2 border-0 text-16 font-500"
                          style={{ borderRadius: '999px', backgroundColor: '#262262', color: '#fff' }}
                        >
                          Book Another Trip
                        </button>
                        <Link
                          href="/travel-packages"
                          className="px-4 py-2 text-16 font-500 text-decoration-none"
                          style={{ borderRadius: '999px', border: '1px solid #262262', color: '#262262' }}
                        >
                          Browse Packages
                        </Link>
                      </div>
                    </div>
                  ) : (
                    <form className="wpforms-validate wpforms-form" onSubmit={handleBookingSubmit} noValidate>
                      <div className="wpforms-field-container">
                        <div className="wpforms-field">
                          <label className="wpforms-field-label">Reservation Type</label>
                          <div className="d-flex gap-3 flex-wrap">
                            <label className="d-flex align-items-center gap-2 text-16 c-dark-blue" style={{ cursor: 'pointer' }}>
                              <input
                                type="radio"
                                name="bookingType"
                                checked={bookingType === 'travel-package'}
                                onChange={() => setBookingType('travel-package')}
                              />
                              Travel Package
                            </label>
                            <label className="d-flex align-items-center gap-2 text-16 c-dark-blue" style={{ cursor: 'pointer' }}>
                              <input
                                type="radio"
                                name="bookingType"
                                checked={bookingType === 'custom-trip'}
                                onChange={() => setBookingType('custom-trip')}
                              />
                              Custom Trip / Corporate Service
                            </label>
                          </div>
                        </div>

                        {bookingType === 'travel-package' ? (
                          <div className="wpforms-field">
                            <label className="wpforms-field-label" htmlFor="booking-package">
                              Select Travel Package <span className="wpforms-required-label">*</span>
                            </label>
                            <select
                              id="booking-package"
                              className="wpforms-field-large"
                              value={selectedPkgId}
                              onChange={(e) => handlePackageChange(e.target.value)}
                            >
                              {packages.map((pkg) => (
                                <option key={pkg.id} value={pkg.id}>
                                  {pkg.orderNumber} — {pkg.title} ({pkg.duration})
                                </option>
                              ))}
                            </select>
                          </div>
                        ) : (
                          <div className="wpforms-field">
                            <label className="wpforms-field-label" htmlFor="booking-service">
                              Service Option <span className="wpforms-required-label">*</span>
                            </label>
                            <select
                              id="booking-service"
                              className="wpforms-field-large"
                              value={serviceOption}
                              onChange={(e) => setServiceOption(e.target.value)}
                            >
                              {SERVICE_OPTIONS.map((opt) => (
                                <option key={opt} value={opt}>
                                  {opt}
                                </option>
                              ))}
                            </select>
                          </div>
                        )}

                        <div className="wpforms-field wpforms-field-layout">
                          <div className="wpforms-layout-row">
                            <div className="wpforms-layout-column wpforms-layout-column-50">
                              <div className="wpforms-field">
                                <label className="wpforms-field-label" htmlFor="booking-departure">
                                  Departure Date <span className="wpforms-required-label">*</span>
                                </label>
                                {bookingType === 'travel-package' && selectedPackage && selectedPackage.departures.length > 0 ? (
                                  <select
                                    id="booking-departure"
                                    className="wpforms-field-large"
                                    value={departureDate}
                                    onChange={(e) => setDepartureDate(e.target.value)}
                                  >
                                    {selectedPackage.departures.map((d) => (
                                      <option key={d} value={d}>
                                        {d}
                                      </option>
                                    ))}
                                    <option value="Custom Date (see notes)">Custom Date (specify in notes)</option>
                                  </select>
                                ) : (
                                  <input
                                    id="booking-departure"
                                    type="date"
                                    className="wpforms-field-large"
                                    value={departureDate}
                                    onChange={(e) => setDepartureDate(e.target.value)}
                                    required
                                  />
                                )}
                              </div>
                            </div>
                            <div className="wpforms-layout-column wpforms-layout-column-50">
                              <div className="row g-2">
                                <div className="col-6">
                                  <label className="wpforms-field-label" htmlFor="booking-adults">
                                    Adults <span className="wpforms-required-label">*</span>
                                  </label>
                                  <input
                                    id="booking-adults"
                                    type="number"
                                    min={1}
                                    max={50}
                                    className="wpforms-field-large"
                                    value={adults}
                                    onChange={(e) => setAdults(Math.max(1, parseInt(e.target.value || '1', 10)))}
                                  />
                                </div>
                                <div className="col-6">
                                  <label className="wpforms-field-label" htmlFor="booking-children">
                                    Children
                                  </label>
                                  <input
                                    id="booking-children"
                                    type="number"
                                    min={0}
                                    max={20}
                                    className="wpforms-field-large"
                                    value={children}
                                    onChange={(e) => setChildren(Math.max(0, parseInt(e.target.value || '0', 10)))}
                                  />
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>

                        <div className="wpforms-field wpforms-field-layout">
                          <div className="wpforms-layout-row">
                            <div className="wpforms-layout-column wpforms-layout-column-50">
                              <div className="wpforms-field">
                                <label className="wpforms-field-label" htmlFor="booking-first">
                                  First name <span className="wpforms-required-label">*</span>
                                </label>
                                <input
                                  id="booking-first"
                                  type="text"
                                  placeholder="First name"
                                  className="wpforms-field-small wpforms-field-required"
                                  value={firstName}
                                  onChange={(e) => setFirstName(e.target.value)}
                                  required
                                />
                              </div>
                            </div>
                            <div className="wpforms-layout-column wpforms-layout-column-50">
                              <div className="wpforms-field">
                                <label className="wpforms-field-label" htmlFor="booking-last">
                                  Last name <span className="wpforms-required-label">*</span>
                                </label>
                                <input
                                  id="booking-last"
                                  type="text"
                                  placeholder="Last name"
                                  className="wpforms-field-small wpforms-field-required"
                                  value={lastName}
                                  onChange={(e) => setLastName(e.target.value)}
                                  required
                                />
                              </div>
                            </div>
                          </div>
                        </div>

                        <div className="wpforms-field wpforms-field-layout">
                          <div className="wpforms-layout-row">
                            <div className="wpforms-layout-column wpforms-layout-column-50">
                              <div className="wpforms-field">
                                <label className="wpforms-field-label" htmlFor="booking-email">
                                  Email address <span className="wpforms-required-label">*</span>
                                </label>
                                <input
                                  id="booking-email"
                                  type="email"
                                  placeholder="Email address"
                                  className="wpforms-field-large wpforms-field-required"
                                  value={email}
                                  onChange={(e) => setEmail(e.target.value)}
                                  required
                                />
                              </div>
                            </div>
                            <div className="wpforms-layout-column wpforms-layout-column-50">
                              <div className="wpforms-field">
                                <label className="wpforms-field-label" htmlFor="booking-phone">
                                  Phone Number <span className="wpforms-required-label">*</span>
                                </label>
                                <input
                                  id="booking-phone"
                                  type="tel"
                                  placeholder="Phone Number"
                                  className="wpforms-field-large wpforms-field-required"
                                  value={phone}
                                  onChange={(e) => setPhone(e.target.value)}
                                  required
                                />
                              </div>
                            </div>
                          </div>
                        </div>

                        <div className="wpforms-field">
                          <label className="wpforms-field-label" htmlFor="booking-company">
                            Company / Vessel Name (Optional)
                          </label>
                          <input
                            id="booking-company"
                            type="text"
                            placeholder="Company or vessel name"
                            className="wpforms-field-large"
                            value={company}
                            onChange={(e) => setCompany(e.target.value)}
                          />
                        </div>

                        <div className="wpforms-field">
                          <label className="wpforms-field-label" htmlFor="booking-notes">
                            Special Requests / Itinerary Notes
                          </label>
                          <textarea
                            id="booking-notes"
                            className="wpforms-field-medium"
                            placeholder="Flight class, hotel preferences, room type, dietary requirements, etc."
                            value={notes}
                            onChange={(e) => setNotes(e.target.value)}
                          />
                        </div>

                        <div className="wpforms-field wpforms-field-checkbox">
                          <ul className="wpforms-field-required">
                            <li className="choice-1 depth-1">
                              <input
                                type="checkbox"
                                id="booking-privacy"
                                checked={privacyAgreed}
                                onChange={(e) => setPrivacyAgreed(e.target.checked)}
                              />
                              <label className="wpforms-field-label-inline" htmlFor="booking-privacy">
                                I agree with the{' '}
                                <a href="https://columbus-travel.com/privacy-policy/" target="_blank" rel="noopener noreferrer">
                                  Privacy Policy
                                </a>
                                .
                              </label>
                            </li>
                          </ul>
                        </div>

                        {formError && (
                          <div className="mb-3">
                            <em className="wpforms-error">{formError}</em>
                          </div>
                        )}
                      </div>

                      <div className="wpforms-submit-container">
                        <div className="button-wrapper">
                          <button
                            type="submit"
                            id="booking-submit-btn"
                            className="wpforms-submit text-end"
                            disabled={submitting}
                            onMouseEnter={() => setBtnHover('forward')}
                            onMouseLeave={() => setBtnHover('reverse')}
                          >
                            {submitting ? 'Booking...' : 'Submit Booking'}
                          </button>
                          <svg width="47" height="47" viewBox="0 0 47 47" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <circle opacity="0.8" cx="23.2569" cy="23.4587" r="23.2594" fill="" />
                            <mask id="mask0_589_860_book" style={{ maskType: 'alpha' }} maskUnits="userSpaceOnUse" x="-1" y="0" width="48" height="47">
                              <circle cx="23.2569" cy="23.4587" r="23.2594" fill="#fff" />
                            </mask>
                            <g mask="url(#mask0_589_860_book)">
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
                      </div>
                    </form>
                  )}
                </div>
              ) : (
                <div className="wpforms-container wpforms-render-modern" id="wpforms-209">
                  <form className="wpforms-form p-4 bg-white" style={{ borderRadius: '20px' }} onSubmit={handleLookup}>
                    <h2 className="text-24 font-600 c-dark-blue mb-3">Check Your Booking Status</h2>
                    <div className="wpforms-field">
                      <label className="wpforms-field-label" htmlFor="lookup-ref">
                        Booking Reference
                      </label>
                      <input
                        id="lookup-ref"
                        type="text"
                        placeholder="e.g. CT-2026-A1B2C3"
                        value={lookupRef}
                        onChange={(e) => setLookupRef(e.target.value)}
                      />
                    </div>
                    <div className="wpforms-field">
                      <label className="wpforms-field-label" htmlFor="lookup-email">
                        Email Address
                      </label>
                      <input
                        id="lookup-email"
                        type="email"
                        placeholder="Email used during booking"
                        value={lookupEmail}
                        onChange={(e) => setLookupEmail(e.target.value)}
                      />
                    </div>
                    {lookupError && <em className="wpforms-error d-block mb-3">{lookupError}</em>}
                    <button
                      type="submit"
                      className="px-4 py-2 border-0 text-16 font-500"
                      style={{ borderRadius: '999px', backgroundColor: '#262262', color: '#fff' }}
                      disabled={lookupLoading}
                    >
                      {lookupLoading ? 'Checking...' : 'Check Status'}
                    </button>

                    {lookupResult && (
                      <div className="mt-4 p-3" style={{ background: '#fef8ed', borderRadius: '14px' }}>
                        <div className="d-flex justify-content-between align-items-center mb-2">
                          <strong className="c-dark-blue text-18">{lookupResult.bookingRef}</strong>
                          <span
                            className="px-3 py-1 text-12 font-600 text-uppercase"
                            style={{
                              borderRadius: '999px',
                              backgroundColor:
                                lookupResult.status === 'confirmed'
                                  ? '#d1fae5'
                                  : lookupResult.status === 'cancelled'
                                  ? '#fee2e2'
                                  : '#dbeafe',
                              color:
                                lookupResult.status === 'confirmed'
                                  ? '#065f46'
                                  : lookupResult.status === 'cancelled'
                                  ? '#991b1b'
                                  : '#1e40af',
                            }}
                          >
                            {lookupResult.status}
                          </span>
                        </div>
                        <div className="text-14 c-dark-blue">
                          <div><strong>Trip:</strong> {lookupResult.packageTitle}</div>
                          <div><strong>Departure:</strong> {lookupResult.departureDate}</div>
                          <div><strong>Travellers:</strong> {lookupResult.firstName} {lookupResult.lastName} ({lookupResult.adults} Adults, {lookupResult.children} Children)</div>
                          {lookupResult.adminNotes && (
                            <div className="mt-2"><strong>Consultant Note:</strong> {lookupResult.adminNotes}</div>
                          )}
                        </div>
                      </div>
                    )}
                  </form>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      <SiteFooter backgroundImage="/assets/images/services/footer-services-bg.png" />
    </PageShell>
  );
}
