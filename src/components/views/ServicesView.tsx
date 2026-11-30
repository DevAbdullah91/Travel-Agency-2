'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import PageShell from '@/components/PageShell';
import SiteHeader from '@/components/SiteHeader';
import SiteFooter from '@/components/SiteFooter';

const SERVICE_CATEGORIES = [
  {
    id: 'executive',
    title: 'Executive Travel',
    tagline: 'Effortless Corporate & VIP Coordination',
    desc: 'Executive travel should feel effortless. At Joyland Travel & Tours, we handle every detail — from premium flights and hotel arrangements to end-to-end itinerary coordination and 24/7 disruption support — so your leadership team stays focused on what matters most.',
    highlights: ['Dedicated travel desk & traveller profiles', 'Flexible corporate fares & priority changes', 'Lounge, visa & chauffeur coordination'],
    img: '/assets/images/services/acc-exec.jpg',
    href: '/plan-your-trip?option=Executive%20Travel',
  },
  {
    id: 'flights',
    title: 'Air Ticketing & Flights',
    tagline: 'One-Way, Round-Trip, Multi-City & Marine Fares',
    desc: 'Enjoy flexible flight options for every journey across a vast network of international and domestic airlines. Our ticketing specialists evaluate routes, fare rules, and upgrade windows while giving you 24/7 emergency rebooking support.',
    highlights: ['Global & domestic airline ticketing', 'Competitive maritime & crew fares', '24/7 rebooking & emergency flight desk'],
    img: '/assets/images/services/acc-flights.jpg',
    href: '/plan-your-trip?option=Flights',
  },
  {
    id: 'hotels',
    title: 'Hotels & Stays',
    tagline: 'Comfort, Proximity & Corporate Value Worldwide',
    desc: 'Discover handpicked 3-star to 5-star hotels, Haramain proximity stays, and business residences tailored for corporate delegations, family vacations, and group retreats across global destinations.',
    highlights: ['Makkah & Madinah Haram-proximity hotels', 'Business-district & resort partnerships', 'Group room blocks & flexible check-ins'],
    img: '/assets/images/services/acc-hotels.jpg',
    href: '/plan-your-trip?option=Hotels',
  },
  {
    id: 'logistics',
    title: 'Logistics & Visas',
    tagline: 'Visas, Transfers & Seamless Ground Support',
    desc: 'Experience end-to-end ground coordination: visit & tourist visa file guidance, airport meet-and-greet, private transfers, travel insurance, and customized group logistics tailored for both business and personal travel.',
    highlights: ['Visit, tourist & Umrah visa guidance', 'Airport transfers & chauffeur transport', 'Group & personal travel logistics'],
    img: '/assets/images/services/acc-logistics.jpg',
    href: '/plan-your-trip?option=Logistics',
  },
];

const VALUE_ADDED_SERVICES = [
  {
    num: '01',
    title: 'Personalised Travel Planning',
    desc: 'Custom itineraries tailored to your schedule, preferences, and budget.',
    img: '/assets/images/services/value-1.jpg',
  },
  {
    num: '02',
    title: 'Transfers & Ground Transport',
    desc: 'Airport transfers, chauffeur services, car rentals, and inter-city shuttles.',
    img: '/assets/images/services/value-2.png',
  },
  {
    num: '03',
    title: 'Exclusive Access & Deals',
    desc: 'Negotiated fare promotions, cabin upgrades, and early check-in privileges.',
    img: '/assets/images/services/value-3.png',
  },
  {
    num: '04',
    title: 'Comprehensive Travel Insurance',
    desc: 'Coverage options for trip cancellations, medical emergencies, and baggage.',
    img: '/assets/images/services/value-4.png',
  },
  {
    num: '05',
    title: 'Group Travel Arrangements',
    desc: 'Seamless logistics and negotiated group rates for delegations and families.',
    img: '/assets/images/services/value-5.png',
  },
  {
    num: '06',
    title: 'Expert Visa & Destination Advice',
    desc: 'Practical guidance on passport requirements, visa applications, and entry rules.',
    img: '/assets/images/services/value-6.jpg',
  },
  {
    num: '07',
    title: 'Loyalty & Rewards Programmes',
    desc: 'Frequent-flyer mileage tracking and airline/hotel partner benefits on every trip.',
    img: '/assets/images/services/value-7.jpg',
  },
];

export default function ServicesView() {
  const [selectedId, setSelectedId] = useState('executive');
  const activeService = SERVICE_CATEGORIES.find((s) => s.id === selectedId) || SERVICE_CATEGORIES[0];

  return (
    <PageShell bodyClass="jl-site">
      <SiteHeader />

      {/* Inner Hero */}
      <section className="jl-page-hero">
        <div className="jl-container">
          <div className="jl-page-hero-grid">
            <div>
              <span className="jl-eyebrow jl-eyebrow--light">Our Services · Joyland Travel &amp; Tours</span>
              <h1 className="jl-h1 text-white">
                Customised, <span className="jl-text-accent">Value-Driven</span> Travel Solutions
              </h1>
              <p className="jl-hero-sub">
                From worldwide air ticketing and hotel stays to Umrah packages, visa consultancy, and corporate travel
                logistics — every detail is handled by our Karachi team.
              </p>
              <div className="d-flex flex-wrap gap-3">
                <Link href="/plan-your-trip" className="jl-btn jl-btn--gold">
                  Request a Quote →
                </Link>
                <a href="tel:+923343761321" className="jl-btn jl-btn--outline-light">
                  Call 0334-3761321
                </a>
              </div>
            </div>

            <div className="jl-page-hero-media">
              <img src="/assets/images/services/hero-square.jpg" alt="Executive travel" />
              <img src="/assets/images/services/hero-portrait.png" alt="Aviation & ticketing" />
              <img
                src="/assets/images/services/hero-landscape.png"
                alt="Global travel network"
                style={{ gridColumn: 'span 2', height: '150px' }}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Service Explorer */}
      <section className="jl-section jl-section--white" id="services-explorer">
        <div className="jl-container">
          <div className="jl-section-header">
            <div style={{ maxWidth: '640px' }}>
              <span className="jl-eyebrow">Core Pillars</span>
              <h2 className="jl-h2">
                Explore Our <span className="jl-text-accent">Specialized Services</span>
              </h2>
            </div>
          </div>

          <div className="jl-tabs" role="tablist" aria-label="Service Categories">
            {SERVICE_CATEGORIES.map((item) => (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={selectedId === item.id}
                className={`jl-tab-btn${selectedId === item.id ? ' is-active' : ''}`}
                onClick={() => setSelectedId(item.id)}
              >
                {item.title}
              </button>
            ))}
          </div>

          <div
            className="bg-white border p-4 p-md-5"
            style={{
              borderRadius: '24px',
              borderColor: 'rgba(38,34,98,0.12)',
              boxShadow: '0 18px 46px rgba(21,18,61,0.08)',
              background: '#fef8ed',
            }}
          >
            <div className="row align-items-center g-4">
              <div className="col-12 col-lg-6">
                <span className="jl-eyebrow jl-eyebrow--gold">{activeService.tagline}</span>
                <h3 className="jl-h2 mb-3">{activeService.title}</h3>
                <p className="jl-lead mb-4">{activeService.desc}</p>
                <ul className="list-unstyled d-grid gap-2 mb-4" style={{ color: '#262262', fontSize: '15px' }}>
                  {activeService.highlights.map((h) => (
                    <li key={h} className="d-flex align-items-center gap-2 fw-medium">
                      <span
                        style={{
                          width: '22px',
                          height: '22px',
                          borderRadius: '50%',
                          background: 'rgba(39,170,225,0.16)',
                          color: '#27aae1',
                          display: 'inline-flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          fontSize: '12px',
                          fontWeight: 700,
                        }}
                      >
                        ✓
                      </span>
                      {h}
                    </li>
                  ))}
                </ul>
                <div className="d-flex flex-wrap gap-3">
                  <Link href={activeService.href} className="jl-btn jl-btn--primary">
                    Book / Request {activeService.title} →
                  </Link>
                  <Link href="/travel-packages" className="jl-btn jl-btn--outline">
                    Browse Packages
                  </Link>
                </div>
              </div>
              <div className="col-12 col-lg-6">
                <img
                  src={activeService.img}
                  alt={activeService.title}
                  className="w-100"
                  style={{ height: '380px', objectFit: 'cover', borderRadius: '20px' }}
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* More About Our Service Approach */}
      <section className="jl-section jl-section--cream">
        <div className="jl-container">
          <div className="jl-section-header jl-section-header--center">
            <span className="jl-eyebrow">End-to-End Care</span>
            <h2 className="jl-h2">
              Personalised Support <span className="jl-text-accent">Every Step of the Way</span>
            </h2>
          </div>

          <div className="row g-4 align-items-center">
            <div className="col-12 col-lg-4">
              <div className="jl-pillar-card h-100">
                <img
                  src="/assets/images/services/about-1.jpg"
                  alt="Group travel coordination"
                  className="w-100 mb-3"
                  style={{ height: '240px', objectFit: 'cover', borderRadius: '14px' }}
                />
                <h3 className="jl-h3 mb-2" style={{ fontSize: '19px' }}>
                  Traveller Profiles &amp; Precision
                </h3>
                <p className="mb-0" style={{ fontSize: '14.5px', color: '#525475' }}>
                  From group travel to hotel accommodations and ground transportation, we manage it all with precision
                  — remembering your preferences and loyalty memberships for a smooth journey every time.
                </p>
              </div>
            </div>

            <div className="col-12 col-lg-4">
              <img
                src="/assets/images/services/about-2.jpg"
                alt="Curated travel lifestyle"
                className="w-100"
                style={{ height: '420px', objectFit: 'cover', borderRadius: '22px' }}
              />
            </div>

            <div className="col-12 col-lg-4">
              <div className="jl-pillar-card h-100">
                <img
                  src="/assets/images/services/about-3.jpg"
                  alt="24/7 emergency travel support"
                  className="w-100 mb-3"
                  style={{ height: '240px', objectFit: 'cover', borderRadius: '14px' }}
                />
                <h3 className="jl-h3 mb-2" style={{ fontSize: '19px' }}>
                  24/7 Emergency Support
                </h3>
                <p className="mb-0" style={{ fontSize: '14.5px', color: '#525475' }}>
                  We evaluate routes and pricing while securing exclusive deals, upgrades, early check-ins, and travel
                  insurance — backed by 24/7 emergency re-booking support so you’re never on your own.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Value Added Services Grid */}
      <section className="jl-section jl-section--white">
        <div className="jl-container">
          <div className="jl-section-header">
            <div style={{ maxWidth: '660px' }}>
              <span className="jl-eyebrow jl-eyebrow--gold">Value Added Services</span>
              <h2 className="jl-h2">
                7 Ways We Elevate <span className="jl-text-accent">Every Journey</span>
              </h2>
            </div>
          </div>

          <div className="jl-grid-3">
            {VALUE_ADDED_SERVICES.map((item) => (
              <article key={item.num} className="jl-service-card">
                <div className="jl-service-thumb" style={{ height: '190px' }}>
                  <img src={item.img} alt={item.title} />
                  <span
                    className="jl-badge jl-badge--gold"
                    style={{ position: 'absolute', top: '14px', left: '14px' }}
                  >
                    {item.num}
                  </span>
                </div>
                <div className="jl-service-body">
                  <h3 className="jl-h3" style={{ fontSize: '19px' }}>
                    {item.title}
                  </h3>
                  <p className="mb-0 mt-2">{item.desc}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Why Us Navy Band */}
      <section className="jl-section jl-section--navy">
        <div className="jl-container">
          <div className="jl-cta-banner">
            <div style={{ maxWidth: '660px' }}>
              <span className="jl-eyebrow jl-eyebrow--light">Why Joyland Travel &amp; Tours?</span>
              <h2 className="jl-h2 text-white mb-2">More Than Bookings — Complete Peace of Mind</h2>
              <p className="mb-0" style={{ color: 'rgba(254,248,237,0.85)', fontSize: '16px' }}>
                Whether it’s a tailored itinerary, Umrah journey, visa assistance, or multi-stop travel planning, you’ll
                have one dedicated point of contact offering fast response times and dependable one-stop service.
              </p>
            </div>
            <div className="d-flex flex-wrap gap-3">
              <Link href="/plan-your-trip" className="jl-btn jl-btn--gold">
                Plan Your Trip →
              </Link>
              <Link href="/contact-us" className="jl-btn jl-btn--outline-light">
                Contact Us
              </Link>
            </div>
          </div>
        </div>
      </section>

      <SiteFooter />
    </PageShell>
  );
}
