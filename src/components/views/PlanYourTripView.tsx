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
  const startAsPackage =
    Boolean(initialPackageId && matchedInitialPkg) ||
    initialOption === 'Travel Package' ||
    (packages.length > 0 && !initialOption);

  const [tab, setTab] = useState<'book' | 'lookup'>('book');
  const [bookingType, setBookingType] = useState<BookingType>(startAsPackage ? 'travel-package' : 'custom-trip');
  const [selectedPkgId, setSelectedPkgId] = useState<string>(matchedInitialPkg?.id || '');
  const [serviceOption, setServiceOption] = useState<string>(
    initialOption && initialOption !== 'Travel Package' ? initialOption : 'Tailor-Made Trip'
  );
  const [departureDate, setDepartureDate] = useState<string>(
    startAsPackage ? matchedInitialPkg?.departures[0] || '' : ''
  );
  const [adults, setAdults] = useState<number>(2);
  const [children, setChildren] = useState<number>(0);
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [company, setCompany] = useState('');
  const [notes, setNotes] = useState('');

  const [submitting, setSubmitting] = useState(false);
  const [formError, setFormError] = useState('');
  const [confirmedBooking, setConfirmedBooking] = useState<Booking | null>(null);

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

  const estimatedTotal =
    bookingType === 'travel-package' && selectedPackage && typeof selectedPackage.pricePerPerson === 'number'
      ? selectedPackage.pricePerPerson * (Math.max(1, adults) + Math.max(0, children))
      : null;

  return (
    <PageShell bodyClass="jl-site">
      <SiteHeader showPlanYourTrip={false} />

      {/* Inner Hero */}
      <section className="jl-page-hero" style={{ padding: '56px 0' }}>
        <div className="jl-container">
          <span className="jl-eyebrow jl-eyebrow--light">Reservations &amp; Booking Desk</span>
          <h1 className="jl-h1 text-white">
            Plan Your <span className="jl-text-accent">Trip</span>
          </h1>
          <p className="jl-hero-sub mb-0">
            Reserve a curated travel package, submit a custom Umrah, corporate, or leisure itinerary request, or track an
            existing reservation reference.
          </p>
        </div>
      </section>

      <section className="jl-section jl-section--cream">
        <div className="jl-container">
          <div className="row g-4 g-lg-5 align-items-start">
            {/* Left Summary Column */}
            <div className="col-12 col-lg-5">
              {bookingType === 'travel-package' && selectedPackage && tab === 'book' ? (
                <div className="jl-pillar-card mb-4">
                  <div className="d-flex gap-3 align-items-center mb-3">
                    <img
                      src={selectedPackage.imageUrl}
                      alt={selectedPackage.title}
                      width={110}
                      height={78}
                      style={{ objectFit: 'cover', borderRadius: '14px', flexShrink: 0 }}
                    />
                    <div>
                      <span className="jl-eyebrow mb-1">
                        {selectedPackage.orderNumber} · {selectedPackage.category}
                      </span>
                      <h2 className="jl-h3" style={{ fontSize: '19px' }}>
                        {selectedPackage.title}
                      </h2>
                      <div style={{ fontSize: '13.5px', color: '#525475' }}>
                        {selectedPackage.destination} · {selectedPackage.duration}
                      </div>
                    </div>
                  </div>
                  <p style={{ fontSize: '14.5px', color: '#525475' }}>{selectedPackage.description}</p>
                  <div className="d-flex flex-wrap justify-content-between align-items-center pt-3 border-top" style={{ fontSize: '14px' }}>
                    <span>
                      <strong>Physical Level:</strong> {selectedPackage.physicalLevel}
                    </span>
                    <span className="fw-semibold" style={{ color: '#27aae1' }}>
                      {typeof selectedPackage.pricePerPerson === 'number'
                        ? `€${selectedPackage.pricePerPerson.toLocaleString()} / person`
                        : 'Price on Request'}
                    </span>
                  </div>
                  {estimatedTotal !== null && (
                    <div className="mt-2 pt-2 border-top d-flex justify-content-between align-items-center fw-semibold" style={{ color: '#262262' }}>
                      <span>Estimated Total ({adults + children} guests):</span>
                      <span>€{estimatedTotal.toLocaleString()}</span>
                    </div>
                  )}
                </div>
              ) : (
                <div className="jl-pillar-card mb-4">
                  <span className="jl-eyebrow jl-eyebrow--gold">Custom Itinerary</span>
                  <h2 className="jl-h3 mb-2">Tailor-Made Travel Planning</h2>
                  <p style={{ fontSize: '14.5px', color: '#525475' }} className="mb-0">
                    Whether you need Umrah arrangements, Schengen/visit visa assistance, multi-city corporate flights,
                    or group holidays, our Karachi desk prepares custom options quickly.
                  </p>
                </div>
              )}

              <div
                className="p-4 text-white"
                style={{
                  borderRadius: '22px',
                  background: 'linear-gradient(145deg, #262262 0%, #15123d 100%)',
                  boxShadow: '0 16px 40px rgba(21,18,61,0.14)',
                }}
              >
                <span className="jl-eyebrow jl-eyebrow--light">Direct Assistance · DTS #6185</span>
                <h3 className="h5 fw-semibold text-white mb-2">Need Immediate Help?</h3>
                <p style={{ fontSize: '14px', color: 'rgba(254,248,237,0.82)' }} className="mb-3">
                  BALAD TRADE CENTER-II (BTC-2), 7th Floor, Office No. 701, Alamgir Road, Bahadurabad, Karachi.
                </p>
                <div className="d-grid gap-2" style={{ fontSize: '14.5px' }}>
                  <a href="tel:+923343761321" style={{ color: '#7dd3fc', fontWeight: 600 }}>
                    Phone / Call: 0334-3761321
                  </a>
                  <a
                    href="https://wa.me/923343761321"
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{ color: '#fde68a', fontWeight: 600 }}
                  >
                    WhatsApp Support Desk ↗
                  </a>
                  <a href="mailto:joylandtravel@gmail.com" style={{ color: '#ffffff' }}>
                    Email: joylandtravel@gmail.com
                  </a>
                </div>
              </div>
            </div>

            {/* Right Interactive Booking / Lookup Card */}
            <div className="col-12 col-lg-7">
              <div className="jl-tabs mb-4">
                <button
                  type="button"
                  onClick={() => setTab('book')}
                  className={`jl-tab-btn${tab === 'book' ? ' is-active' : ''}`}
                >
                  New Booking / Request
                </button>
                <button
                  type="button"
                  onClick={() => setTab('lookup')}
                  className={`jl-tab-btn${tab === 'lookup' ? ' is-active' : ''}`}
                >
                  Track Booking Status
                </button>
              </div>

              {tab === 'book' ? (
                confirmedBooking ? (
                  <div id="booking-confirmation-card" className="jl-pillar-card p-4 p-md-5">
                    <span className="jl-eyebrow jl-eyebrow--gold">Booking Received</span>
                    <h2 className="jl-h2 mb-2" style={{ fontSize: '30px' }}>
                      Thank you, {confirmedBooking.firstName}!
                    </h2>
                    <p style={{ color: '#525475' }} className="mb-4">
                      Your reservation request has been recorded. Our travel consultants will confirm availability
                      shortly.
                    </p>
                    <div className="p-4 mb-4" style={{ background: '#fef8ed', borderRadius: '16px', border: '1px solid rgba(38,34,98,0.1)' }}>
                      <div style={{ fontSize: '13px', color: '#525475', fontWeight: 600 }}>BOOKING REFERENCE</div>
                      <div className="fw-bold my-1" style={{ fontSize: '26px', color: '#262262' }} data-testid="booking-ref">
                        {confirmedBooking.bookingRef}
                      </div>
                      <div style={{ fontSize: '14.5px', color: '#262262' }}>
                        <strong>Trip:</strong> {confirmedBooking.packageTitle}
                        <br />
                        <strong>Departure:</strong> {confirmedBooking.departureDate}
                        <br />
                        <strong>Guests:</strong> {confirmedBooking.adults} Adults, {confirmedBooking.children} Children
                        <br />
                        <strong>Status:</strong> <span className="text-uppercase fw-semibold">{confirmedBooking.status}</span>
                      </div>
                    </div>
                    <div className="d-flex flex-wrap gap-2">
                      <button
                        type="button"
                        onClick={() => {
                          setTab('lookup');
                          setLookupResult(confirmedBooking);
                        }}
                        className="jl-btn jl-btn--accent"
                      >
                        Track This Booking
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setConfirmedBooking(null);
                          setNotes('');
                        }}
                        className="jl-btn jl-btn--primary"
                      >
                        Book Another Trip
                      </button>
                      <Link href="/travel-packages" className="jl-btn jl-btn--outline">
                        Browse Packages
                      </Link>
                    </div>
                  </div>
                ) : (
                  <form className="jl-pillar-card p-4 p-md-5" onSubmit={handleBookingSubmit} noValidate>
                    <h2 className="jl-h3 mb-4">Trip &amp; Traveler Details</h2>

                    <div className="mb-4">
                      <span className="jl-field-label">Reservation Type</span>
                      <div className="d-flex gap-3 flex-wrap">
                        <label className="d-flex align-items-center gap-2 fw-medium" style={{ cursor: 'pointer' }}>
                          <input
                            type="radio"
                            name="bookingType"
                            checked={bookingType === 'travel-package'}
                            onChange={() => setBookingType('travel-package')}
                          />
                          Travel Package
                        </label>
                        <label className="d-flex align-items-center gap-2 fw-medium" style={{ cursor: 'pointer' }}>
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
                      <div className="mb-3">
                        <label className="jl-field-label" htmlFor="booking-package">
                          Select Travel Package *
                        </label>
                        <select
                          id="booking-package"
                          className="jl-select"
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
                      <div className="mb-3">
                        <label className="jl-field-label" htmlFor="booking-service">
                          Service Option *
                        </label>
                        <select
                          id="booking-service"
                          className="jl-select"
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

                    <div className="row g-3 mb-3">
                      <div className="col-12 col-md-6">
                        <label className="jl-field-label" htmlFor="booking-departure">
                          Departure Date *
                        </label>
                        {bookingType === 'travel-package' && selectedPackage && selectedPackage.departures.length > 0 ? (
                          <select
                            id="booking-departure"
                            className="jl-select"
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
                            className="jl-input"
                            value={departureDate}
                            onChange={(e) => setDepartureDate(e.target.value)}
                            required
                          />
                        )}
                      </div>
                      <div className="col-6 col-md-3">
                        <label className="jl-field-label" htmlFor="booking-adults">
                          Adults *
                        </label>
                        <input
                          id="booking-adults"
                          type="number"
                          min={1}
                          max={50}
                          className="jl-input"
                          value={adults}
                          onChange={(e) => setAdults(Math.max(1, parseInt(e.target.value || '1', 10)))}
                        />
                      </div>
                      <div className="col-6 col-md-3">
                        <label className="jl-field-label" htmlFor="booking-children">
                          Children
                        </label>
                        <input
                          id="booking-children"
                          type="number"
                          min={0}
                          max={20}
                          className="jl-input"
                          value={children}
                          onChange={(e) => setChildren(Math.max(0, parseInt(e.target.value || '0', 10)))}
                        />
                      </div>
                    </div>

                    <div className="row g-3 mb-3">
                      <div className="col-12 col-md-6">
                        <label className="jl-field-label" htmlFor="booking-first">
                          First Name *
                        </label>
                        <input
                          id="booking-first"
                          type="text"
                          placeholder="First name"
                          className="jl-input"
                          value={firstName}
                          onChange={(e) => setFirstName(e.target.value)}
                          required
                        />
                      </div>
                      <div className="col-12 col-md-6">
                        <label className="jl-field-label" htmlFor="booking-last">
                          Last Name *
                        </label>
                        <input
                          id="booking-last"
                          type="text"
                          placeholder="Last name"
                          className="jl-input"
                          value={lastName}
                          onChange={(e) => setLastName(e.target.value)}
                          required
                        />
                      </div>
                    </div>

                    <div className="row g-3 mb-3">
                      <div className="col-12 col-md-6">
                        <label className="jl-field-label" htmlFor="booking-email">
                          Email Address *
                        </label>
                        <input
                          id="booking-email"
                          type="email"
                          placeholder="Email address"
                          className="jl-input"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          required
                        />
                      </div>
                      <div className="col-12 col-md-6">
                        <label className="jl-field-label" htmlFor="booking-phone">
                          Phone / WhatsApp *
                        </label>
                        <input
                          id="booking-phone"
                          type="tel"
                          placeholder="Phone or WhatsApp number"
                          className="jl-input"
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          required
                        />
                      </div>
                    </div>

                    <div className="mb-3">
                      <label className="jl-field-label" htmlFor="booking-company">
                        Company / Vessel Name (Optional)
                      </label>
                      <input
                        id="booking-company"
                        type="text"
                        placeholder="Company or vessel name"
                        className="jl-input"
                        value={company}
                        onChange={(e) => setCompany(e.target.value)}
                      />
                    </div>

                    <div className="mb-4">
                      <label className="jl-field-label" htmlFor="booking-notes">
                        Special Requests / Itinerary Notes
                      </label>
                      <textarea
                        id="booking-notes"
                        rows={4}
                        className="jl-textarea"
                        placeholder="Flight class, hotel preferences, Umrah room type, visa queries, etc."
                        value={notes}
                        onChange={(e) => setNotes(e.target.value)}
                      />
                    </div>

                    {formError && (
                      <div className="p-3 mb-3" style={{ background: '#fee2e2', color: '#991b1b', borderRadius: '12px', fontSize: '14px' }}>
                        {formError}
                      </div>
                    )}

                    <button type="submit" id="booking-submit-btn" className="jl-btn jl-btn--primary w-100" disabled={submitting}>
                      {submitting ? 'Submitting Booking...' : 'Submit Booking Request →'}
                    </button>
                  </form>
                )
              ) : (
                <form className="jl-pillar-card p-4 p-md-5" onSubmit={handleLookup}>
                  <h2 className="jl-h3 mb-2">Check Your Booking Status</h2>
                  <p style={{ fontSize: '14.5px', color: '#525475' }} className="mb-4">
                    Enter the booking reference and email address used during reservation.
                  </p>

                  <div className="mb-3">
                    <label className="jl-field-label" htmlFor="lookup-ref">
                      Booking Reference *
                    </label>
                    <input
                      id="lookup-ref"
                      type="text"
                      className="jl-input"
                      placeholder="e.g. CT-2026-A1B2C3"
                      value={lookupRef}
                      onChange={(e) => setLookupRef(e.target.value)}
                    />
                  </div>

                  <div className="mb-4">
                    <label className="jl-field-label" htmlFor="lookup-email">
                      Email Address *
                    </label>
                    <input
                      id="lookup-email"
                      type="email"
                      className="jl-input"
                      placeholder="Email used during booking"
                      value={lookupEmail}
                      onChange={(e) => setLookupEmail(e.target.value)}
                    />
                  </div>

                  {lookupError && (
                    <div className="p-3 mb-3" style={{ background: '#fee2e2', color: '#991b1b', borderRadius: '12px', fontSize: '14px' }}>
                      {lookupError}
                    </div>
                  )}

                  <button type="submit" className="jl-btn jl-btn--primary" disabled={lookupLoading}>
                    {lookupLoading ? 'Checking...' : 'Check Status →'}
                  </button>

                  {lookupResult && (
                    <div className="mt-4 p-4" style={{ background: '#fef8ed', borderRadius: '16px', border: '1px solid rgba(38,34,98,0.12)' }}>
                      <div className="d-flex justify-content-between align-items-center mb-2">
                        <strong style={{ fontSize: '18px', color: '#262262' }}>{lookupResult.bookingRef}</strong>
                        <span
                          className="px-3 py-1 fw-semibold text-uppercase"
                          style={{
                            borderRadius: '999px',
                            fontSize: '12px',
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
                      <div style={{ fontSize: '14.5px', color: '#262262' }}>
                        <div>
                          <strong>Trip:</strong> {lookupResult.packageTitle}
                        </div>
                        <div>
                          <strong>Departure:</strong> {lookupResult.departureDate}
                        </div>
                        <div>
                          <strong>Travellers:</strong> {lookupResult.firstName} {lookupResult.lastName} (
                          {lookupResult.adults} Adults, {lookupResult.children} Children)
                        </div>
                        {lookupResult.adminNotes && (
                          <div className="mt-2">
                            <strong>Consultant Note:</strong> {lookupResult.adminNotes}
                          </div>
                        )}
                      </div>
                    </div>
                  )}
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      <SiteFooter />
    </PageShell>
  );
}
