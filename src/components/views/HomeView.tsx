'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import PageShell from '@/components/PageShell';
import SiteHeader from '@/components/SiteHeader';
import GlobalPresenceMap from '@/components/GlobalPresenceMap';
import SiteFooter from '@/components/SiteFooter';
import type { TravelPackage } from '@/types/travel';

interface HomeViewProps {
  packages: TravelPackage[];
}

const CORE_SERVICES = [
  {
    title: 'Umrah & Spiritual Travel',
    desc: 'Flexible 7, 10, 15 & 21-day Umrah packages from Karachi with Haramain proximity hotels, visa processing, transfers & guided Ziyarat.',
    img: '/assets/images/about/vision-bg.jpg',
    href: '/plan-your-trip?option=Tailor-Made%20Trip',
    tag: 'Pilgrimage',
  },
  {
    title: 'Air Ticketing & Flights',
    desc: 'Competitive domestic, international, and maritime fares across global airlines with rapid rebooking and 24/7 fare desk support.',
    img: '/assets/images/service-flights.jpg',
    href: '/services#services-explorer',
    tag: 'Global Fares',
  },
  {
    title: 'Global Hotel Stays',
    desc: 'Handpicked 3-star to 5-star hotels and corporate apartments worldwide, curated for business comfort and memorable family vacations.',
    img: '/assets/images/service-hotels.jpg',
    href: '/services#services-explorer',
    tag: 'Hospitality',
  },
  {
    title: 'Executive & Marine Travel',
    desc: 'Precision crew rotation, marine fares, and executive itinerary management backed by decades of specialized coordination.',
    img: '/assets/images/service-executive.jpg',
    href: '/services#services-explorer',
    tag: 'Corporate',
  },
  {
    title: 'Visa Facilitation & Guidance',
    desc: 'End-to-end tourist, visit, and business visa consultation, document verification, and embassy appointment support.',
    img: '/assets/images/travel-packages/pkg-01.jpg',
    href: '/plan-your-trip?option=Tailor-Made%20Trip',
    tag: 'Visas',
  },
  {
    title: 'Logistics & Group Tours',
    desc: 'Coordinated group departures, airport meet-and-greet, private transfers, and customized multi-city holiday itineraries.',
    img: '/assets/images/service-logistics.jpg',
    href: '/travel-packages',
    tag: 'Group Tours',
  },
];

const CURATED_HIGHLIGHTS = [
  {
    id: 'umrah-10',
    badge: 'Umrah & Spiritual',
    duration: '10 Days',
    destination: 'Saudi Arabia',
    title: '10 Days Haramain Comfort Umrah Package',
    desc: 'Includes Umrah visa processing, return airfare from Karachi, comfortable Makkah & Madinah hotels, and inter-city transport.',
    img: '/assets/images/about/values-right.jpg',
    href: '/plan-your-trip?option=Tailor-Made%20Trip',
  },
  {
    id: 'umrah-15',
    badge: 'Umrah & Spiritual',
    duration: '15 Days',
    destination: 'Saudi Arabia',
    title: '15 Days Balanced Umrah & Ziyarat Journey',
    desc: 'Extended spiritual stay with guided historical Ziyarat in Makkah and Madinah, airport transfers, and 24/7 ground assistance.',
    img: '/assets/images/about/vision-square.jpg',
    href: '/plan-your-trip?option=Tailor-Made%20Trip',
  },
  {
    id: 'exec-dubai',
    badge: 'Executive & Custom',
    duration: '4 Nights',
    destination: 'UAE & Gulf',
    title: 'Dubai & Abu Dhabi Executive / Family Escape',
    desc: 'Custom flight + luxury stay packages tailored for corporate delegations, trade visits, or stress-free family holidays.',
    img: '/assets/images/services/about-2.jpg',
    href: '/plan-your-trip?option=Executive%20Travel',
  },
];

const REGIONS = [
  {
    name: 'Europe & Caucasus',
    subtitle: 'Georgia, Türkiye, Schengen & UK itineraries',
    img: '/assets/images/travel-packages/pkg-01.jpg',
    href: '/travel-packages?destination=Europe',
  },
  {
    name: 'Saudi Arabia & Haramain',
    subtitle: 'Makkah, Madinah & complete Umrah services',
    img: '/assets/images/about/vision-bg.jpg',
    href: '/plan-your-trip?option=Tailor-Made%20Trip',
  },
  {
    name: 'UAE & Middle East',
    subtitle: 'Dubai, Doha, Riyadh & Bahrain corporate stays',
    img: '/assets/images/services/about-1.jpg',
    href: '/plan-your-trip?option=Executive%20Travel',
  },
  {
    name: 'Asia & Island Escapes',
    subtitle: 'Thailand, Malaysia, Baku & northern Pakistan',
    img: '/assets/images/travel-packages/pkg-02.jpg',
    href: '/travel-packages',
  },
];

const TESTIMONIALS = [
  {
    quote:
      'Joyland Travel & Tours handled our entire group departure smoothly from Karachi — flights, hotels, and ground transfers ran right on schedule without a single hitch.',
    author: 'KMeaters Cycling Team',
    role: 'International Group Tour · Arcalis',
  },
  {
    quote:
      'From transparent fare options to prompt WhatsApp support whenever our flight timing shifted, their Bahadurabad team makes corporate travel effortless.',
    author: 'Tariq M.',
    role: 'Corporate & Maritime Client · Karachi',
  },
  {
    quote:
      'Our family holiday and visa paperwork were organized with real care and clarity. Every hotel and transfer matched exactly what was promised.',
    author: 'Sana & Family',
    role: 'Leisure Holiday Package',
  },
];

const FAQS = [
  {
    q: 'How do I book a travel package or request a custom trip with Joyland?',
    a: 'You can reserve any listed package directly through our Plan Your Trip page or choose "Tailor-Made Trip" to specify your destination, dates, and number of travelers. You will receive an instant booking reference number to track your status online.',
  },
  {
    q: 'Are you a licensed travel agency in Pakistan?',
    a: 'Yes. Joyland Travel & Tours operates under Department of Tourist Services (DTS) Licence No. 6185, with our head office at Balad Trade Center-II (BTC-2), 7th Floor, Office No. 701, Alamgir Road, Bahadurabad, Karachi.',
  },
  {
    q: 'Do you arrange Umrah packages and visit visas alongside air ticketing?',
    a: 'Yes. We provide complete Umrah arrangements (visas, return flights, Makkah and Madinah hotels, and transfers), worldwide visit/tourist visa guidance, hotel bookings, and both corporate and leisure air ticketing.',
  },
  {
    q: 'Can I track or verify a submitted booking request online?',
    a: 'Yes! Visit the Plan Your Trip page and switch to the "Check Booking Status" tab. Enter your booking reference (e.g. JL-...) and email address to view live status updates from our team.',
  },
  {
    q: 'How quickly can I reach your team for urgent flight changes or maritime crew travel?',
    a: 'Our travel desk offers responsive 24/7 support via phone and WhatsApp at 0334-3761321 or email at joylandtravel@gmail.com for itinerary updates, rebookings, and urgent travel coordination.',
  },
];

export default function HomeView({ packages }: HomeViewProps) {
  const router = useRouter();
  const [searchDestination, setSearchDestination] = useState('');
  const [searchCategory, setSearchCategory] = useState('');
  const [searchDuration, setSearchDuration] = useState('');
  const [activeTab, setActiveTab] = useState<'all' | 'group' | 'europe' | 'umrah' | 'executive'>('all');
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const handleQuickSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (searchDestination) params.set('destination', searchDestination);
    if (searchCategory) params.set('category', searchCategory);
    if (searchDuration) params.set('duration', searchDuration);
    const qs = params.toString();
    router.push(qs ? `/travel-packages?${qs}` : '/travel-packages');
  };

  const filteredLivePackages = useMemo(() => {
    if (activeTab === 'all') return packages.slice(0, 6);
    if (activeTab === 'group') {
      return packages.filter((p) => p.categorySlug.includes('group') || p.category.toLowerCase().includes('group'));
    }
    if (activeTab === 'europe') {
      return packages.filter((p) => p.destination.toLowerCase().includes('europe'));
    }
    if (activeTab === 'umrah') {
      return packages.filter(
        (p) =>
          p.category.toLowerCase().includes('umrah') ||
          p.destination.toLowerCase().includes('saudi') ||
          p.title.toLowerCase().includes('umrah')
      );
    }
    return packages.filter(
      (p) => p.category.toLowerCase().includes('executive') || p.category.toLowerCase().includes('custom')
    );
  }, [activeTab, packages]);

  const destinations = useMemo(
    () => Array.from(new Set(packages.map((p) => p.destination))).filter(Boolean),
    [packages]
  );

  const durations = useMemo(
    () => Array.from(new Set(packages.map((p) => p.duration))).filter(Boolean),
    [packages]
  );

  return (
    <PageShell wrapperId="home" bodyClass="jl-site">
      <SiteHeader />

      {/* 1. High-Impact Hero Section */}
      <section className="jl-hero">
        <div className="jl-hero-bg">
          <picture>
            <source srcSet="/assets/images/hero-bg.webp" type="image/webp" />
            <img src="/assets/images/hero-bg.jpg" alt="" fetchPriority="high" />
          </picture>
        </div>
        <div className="jl-hero-overlay" />

        <div className="jl-container">
          <div className="jl-hero-grid">
            <div>
              <span className="jl-eyebrow jl-eyebrow--light">
                DTS Licence No. 6185 · Karachi, Pakistan
              </span>
              <h1 className="jl-h1 text-white">
                Trusted, Premium &amp; <span className="jl-text-accent">Seamless</span> Travel Solutions
              </h1>
              <p className="jl-hero-sub">
                From international tour packages and sacred Umrah journeys to worldwide air ticketing, visa assistance,
                and maritime corporate logistics — Joyland Travel &amp; Tours turns every journey into a smooth
                experience.
              </p>

              <div className="jl-hero-actions">
                <Link href="/travel-packages" className="jl-btn jl-btn--gold">
                  Explore Packages
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.3">
                    <line x1="5" y1="12" x2="19" y2="12" />
                    <polyline points="12 5 19 12 12 19" />
                  </svg>
                </Link>
                <Link href="/plan-your-trip" className="jl-btn jl-btn--outline-light">
                  Plan Custom Trip
                </Link>
              </div>

              <div className="jl-hero-metrics">
                <div className="jl-hero-metric">
                  <strong>27+ Years</strong>
                  <span>Travel &amp; Maritime Expertise</span>
                </div>
                <div className="jl-hero-metric">
                  <strong>60,000+</strong>
                  <span>Tickets Issued Annually</span>
                </div>
                <div className="jl-hero-metric">
                  <strong>24/7 Desk</strong>
                  <span>Karachi &amp; Global Support</span>
                </div>
              </div>
            </div>

            <div className="jl-hero-showcase">
              <div className="jl-hero-logo-card">
                <img src="/assets/images/na-bg.png" alt="Joyland Travels & Tours" width={72} height={72} />
                <div>
                  <strong className="d-block" style={{ fontSize: '18px', color: '#262262' }}>
                    Joyland Travel &amp; Tours
                  </strong>
                  <span style={{ fontSize: '13px', color: '#525475' }}>
                    Bahadurabad, Karachi · DTS Licence No. 6185
                  </span>
                </div>
              </div>

              <ul className="jl-hero-checklist">
                <li>
                  <span className="jl-check-icon">✓</span>
                  <span>
                    <strong>Curated Group &amp; Family Tours</strong> across Europe, Caucasus, Asia &amp; Middle East
                  </span>
                </li>
                <li>
                  <span className="jl-check-icon">✓</span>
                  <span>
                    <strong>Umrah &amp; Haramain Stays</strong> with visa facilitation, flights &amp; guided Ziyarat
                  </span>
                </li>
                <li>
                  <span className="jl-check-icon">✓</span>
                  <span>
                    <strong>Executive &amp; Maritime Travel</strong> with 430+ contracted vessels &amp; 24/7 care
                  </span>
                </li>
                <li>
                  <span className="jl-check-icon">✓</span>
                  <span>
                    <strong>Direct Concierge Desk</strong> via WhatsApp{' '}
                    <a href="tel:+923343761321" style={{ color: '#93dcf8', fontWeight: 600 }}>
                      0334-3761321
                    </a>
                  </span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Floating Quick Trip Search / Inquiry Widget */}
      <div className="jl-search-dock">
        <div className="jl-container">
          <form className="jl-search-card" onSubmit={handleQuickSearch}>
            <div className="jl-search-grid">
              <div>
                <label htmlFor="hero-destination" className="jl-field-label">
                  Destination / Region
                </label>
                <select
                  id="hero-destination"
                  className="jl-select"
                  value={searchDestination}
                  onChange={(e) => setSearchDestination(e.target.value)}
                >
                  <option value="">All Destinations</option>
                  {destinations.map((d) => (
                    <option key={d} value={d}>
                      {d}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="hero-category" className="jl-field-label">
                  Travel Style
                </label>
                <select
                  id="hero-category"
                  className="jl-select"
                  value={searchCategory}
                  onChange={(e) => setSearchCategory(e.target.value)}
                >
                  <option value="">All Travel Styles</option>
                  <option value="group-travel">Group Travel</option>
                  <option value="umrah">Umrah &amp; Spiritual</option>
                  <option value="executive">Executive &amp; Corporate</option>
                </select>
              </div>

              <div>
                <label htmlFor="hero-duration" className="jl-field-label">
                  Duration
                </label>
                <select
                  id="hero-duration"
                  className="jl-select"
                  value={searchDuration}
                  onChange={(e) => setSearchDuration(e.target.value)}
                >
                  <option value="">Any Duration</option>
                  {durations.map((dur) => (
                    <option key={dur} value={dur}>
                      {dur}
                    </option>
                  ))}
                </select>
              </div>

              <button type="submit" className="jl-btn jl-btn--primary" style={{ minHeight: '49px' }}>
                Search Packages
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.3">
                  <circle cx="11" cy="11" r="8" />
                  <line x1="21" y1="21" x2="16.65" y2="16.65" />
                </svg>
              </button>
            </div>
          </form>
        </div>
      </div>

      {/* 3. Core Services Grid */}
      <section className="jl-section jl-section--cream" id="services">
        <div className="jl-container">
          <div className="jl-section-header">
            <div style={{ maxWidth: '640px' }}>
              <span className="jl-eyebrow">Our Services</span>
              <h2 className="jl-h2">
                Complete Travel Solutions <span className="jl-text-accent">Under One Roof</span>
              </h2>
              <p className="jl-lead mt-3 mb-0">
                Whether booking a corporate flight, a family holiday, or a sacred pilgrimage, Joyland handles every
                detail with precision and transparency.
              </p>
            </div>
            <Link href="/services" className="jl-btn jl-btn--outline">
              Explore All Services →
            </Link>
          </div>

          <div className="jl-grid-3">
            {CORE_SERVICES.map((svc) => (
              <article key={svc.title} className="jl-service-card">
                <div className="jl-service-thumb">
                  <img src={svc.img} alt={svc.title} />
                  <span
                    className="jl-badge jl-badge--light"
                    style={{ position: 'absolute', top: '14px', right: '14px' }}
                  >
                    {svc.tag}
                  </span>
                </div>
                <div className="jl-service-body">
                  <h3 className="jl-h3">{svc.title}</h3>
                  <p>{svc.desc}</p>
                  <Link href={svc.href} className="jl-link-arrow">
                    Request Consultation <span aria-hidden="true">→</span>
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Featured Travel Packages with Category Tabs */}
      <section className="jl-section jl-section--white" id="featured-packages">
        <div className="jl-container">
          <div className="jl-section-header">
            <div style={{ maxWidth: '660px' }}>
              <span className="jl-eyebrow jl-eyebrow--gold">Featured Packages</span>
              <h2 className="jl-h2">
                Curated Journeys From <span className="jl-text-accent">Karachi to the World</span>
              </h2>
              <p className="jl-lead mt-3 mb-0">
                Explore live seasonal group tours, spiritual Umrah itineraries, and tailor-made getaways ready to book
                online.
              </p>
            </div>
            <Link href="/travel-packages" className="jl-btn jl-btn--primary">
              View All Packages →
            </Link>
          </div>

          <div className="jl-tabs" role="tablist" aria-label="Package Categories">
            {[
              { id: 'all', label: 'All Packages' },
              { id: 'group', label: 'Group Travel' },
              { id: 'europe', label: 'Europe & Caucasus' },
              { id: 'umrah', label: 'Umrah & Spiritual' },
              { id: 'executive', label: 'Executive & Custom' },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={activeTab === tab.id}
                className={`jl-tab-btn${activeTab === tab.id ? ' is-active' : ''}`}
                onClick={() => setActiveTab(tab.id as typeof activeTab)}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {filteredLivePackages.length > 0 ? (
            <div className="jl-grid-3">
              {filteredLivePackages.map((pkg) => (
                <article key={pkg.id} className="jl-pkg-card">
                  <div className="jl-pkg-media">
                    <img src={pkg.imageUrl} alt={pkg.title} />
                    <div className="jl-pkg-badges">
                      <span className="jl-badge">{pkg.category}</span>
                      <span className="jl-badge jl-badge--gold">{pkg.duration}</span>
                    </div>
                  </div>
                  <div className="jl-pkg-body">
                    <div className="jl-pkg-meta">
                      <span>{pkg.destination}</span>
                      <span>·</span>
                      <span>{pkg.style}</span>
                    </div>
                    <h3 className="jl-h3">{pkg.title}</h3>
                    <p className="jl-pkg-desc">{pkg.description}</p>
                    <div className="jl-pkg-specs">
                      <span>
                        <strong>Schedule</strong>
                        {pkg.months || 'Year-round'}
                      </span>
                      <span>
                        <strong>Pace</strong>
                        {pkg.physicalLevel || 'Suitable for All'}
                      </span>
                    </div>
                    <div className="jl-pkg-footer">
                      <div className="jl-pkg-price">
                        {typeof pkg.pricePerPerson === 'number'
                          ? `€${pkg.pricePerPerson.toLocaleString()}`
                          : 'Price on Request'}
                        <small>{pkg.departures[0] ? `Next: ${pkg.departures[0]}` : 'Flexible Dates'}</small>
                      </div>
                      <Link href={`/plan-your-trip?ID=${encodeURIComponent(pkg.id)}`} className="jl-btn jl-btn--primary jl-btn--sm">
                        Book Now →
                      </Link>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="jl-grid-3">
              {CURATED_HIGHLIGHTS.filter((c) =>
                activeTab === 'umrah'
                  ? c.badge.includes('Umrah')
                  : activeTab === 'executive'
                  ? c.badge.includes('Executive')
                  : true
              ).map((item) => (
                <article key={item.id} className="jl-pkg-card">
                  <div className="jl-pkg-media">
                    <img src={item.img} alt={item.title} />
                    <div className="jl-pkg-badges">
                      <span className="jl-badge">{item.badge}</span>
                      <span className="jl-badge jl-badge--gold">{item.duration}</span>
                    </div>
                  </div>
                  <div className="jl-pkg-body">
                    <div className="jl-pkg-meta">
                      <span>{item.destination}</span>
                      <span>·</span>
                      <span>Custom Departures</span>
                    </div>
                    <h3 className="jl-h3">{item.title}</h3>
                    <p className="jl-pkg-desc">{item.desc}</p>
                    <div className="jl-pkg-footer mt-auto pt-3 border-top">
                      <div className="jl-pkg-price">
                        Tailor-Made Quote
                        <small>Karachi Departures</small>
                      </div>
                      <Link href={item.href} className="jl-btn jl-btn--primary jl-btn--sm">
                        Inquire Now →
                      </Link>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* 5. Explore Travel Regions + Interactive Global Presence Globe */}
      <section className="jl-section jl-section--sand" id="travel-regions">
        <div className="jl-container">
          <div className="jl-section-header jl-section-header--center">
            <span className="jl-eyebrow">Explore Travel Regions</span>
            <h2 className="jl-h2">
              Your Gateway to <span className="jl-text-accent">Every Continent</span>
            </h2>
            <p className="jl-lead mt-3 mb-0">
              From spiritual sanctuaries in Saudi Arabia to cultural capitals in Europe and tropical escapes across
              Asia, explore key corridors served directly from our Karachi desk.
            </p>
          </div>

          <div className="jl-grid-4 mb-5">
            {REGIONS.map((reg) => (
              <Link key={reg.name} href={reg.href} className="jl-region-card">
                <img src={reg.img} alt={reg.name} />
                <div className="jl-region-content">
                  <h3 className="h4 fw-semibold text-white mb-1">{reg.name}</h3>
                  <p className="mb-2" style={{ fontSize: '13.5px', color: 'rgba(255,255,255,0.82)' }}>
                    {reg.subtitle}
                  </p>
                  <span style={{ fontSize: '13px', fontWeight: 600, color: '#fde68a' }}>
                    Explore Region →
                  </span>
                </div>
              </Link>
            ))}
          </div>

          <div className="jl-globe-panel">
            <div className="d-flex flex-wrap align-items-center justify-content-between gap-2 mb-3">
              <div>
                <h3 className="jl-h3">Interactive Global Network</h3>
                <p className="mb-0" style={{ fontSize: '14px', color: '#525475' }}>
                  Click any regional desk below or rotate the globe to inspect our operational hubs.
                </p>
              </div>
              <span className="jl-badge">Head Office: Karachi, PK</span>
            </div>
            <GlobalPresenceMap />
          </div>
        </div>
      </section>

      {/* 6. Why Choose Joyland & Experience Counters */}
      <section className="jl-section jl-section--navy">
        <div className="jl-container">
          <div className="jl-section-header">
            <div style={{ maxWidth: '640px' }}>
              <span className="jl-eyebrow jl-eyebrow--light">Why Choose Joyland</span>
              <h2 className="jl-h2 text-white">
                A Wealth of Experience, <span className="jl-text-accent">Built on Trust</span>
              </h2>
            </div>
            <Link href="/about" className="jl-btn jl-btn--outline-light">
              Our Story &amp; Credentials →
            </Link>
          </div>

          <div className="jl-grid-4 mb-5">
            <div className="jl-stat-box">
              <div className="jl-stat-num">430+</div>
              <div style={{ color: 'rgba(255,255,255,0.8)', fontSize: '15px' }}>Contracted Maritime Vessels</div>
            </div>
            <div className="jl-stat-box">
              <div className="jl-stat-num">60,000+</div>
              <div style={{ color: 'rgba(255,255,255,0.8)', fontSize: '15px' }}>Issued Tickets Annually</div>
            </div>
            <div className="jl-stat-box">
              <div className="jl-stat-num">27+ Yrs</div>
              <div style={{ color: 'rgba(255,255,255,0.8)', fontSize: '15px' }}>Industry Experience &amp; Care</div>
            </div>
            <div className="jl-stat-box">
              <div className="jl-stat-num">€50M+</div>
              <div style={{ color: 'rgba(255,255,255,0.8)', fontSize: '15px' }}>Global Travel Volume</div>
            </div>
          </div>

          <div className="jl-grid-4">
            {[
              {
                title: 'DTS Licensed Agency',
                desc: 'Officially registered under DTS Licence No. 6185 for complete peace of mind.',
              },
              {
                title: 'Dedicated Consultants',
                desc: 'Experienced specialists for corporate, marine, Umrah, and family travel planning.',
              },
              {
                title: 'Transparent Pricing',
                desc: 'Clear fare breakdowns, honest hotel tiers, and no hidden surprises.',
              },
              {
                title: '24/7 Active Support',
                desc: 'Direct Karachi phone & WhatsApp assistance whenever schedules change.',
              },
            ].map((pillar) => (
              <div key={pillar.title} className="jl-pillar-card">
                <div className="jl-pillar-icon">★</div>
                <h3 className="jl-h3 mb-2" style={{ fontSize: '18px' }}>
                  {pillar.title}
                </h3>
                <p className="mb-0" style={{ fontSize: '14px', color: '#525475' }}>
                  {pillar.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Client Testimonials & Travel Insights */}
      <section className="jl-section jl-section--cream" id="latest-news">
        <div className="jl-container">
          <div className="jl-section-header jl-section-header--center">
            <span className="jl-eyebrow">Every Journey Has a Story</span>
            <h2 className="jl-h2">
              Traveler Stories &amp; <span className="jl-text-accent">Recent Highlights</span>
            </h2>
          </div>

          <div className="jl-grid-3 mb-5">
            {TESTIMONIALS.map((item) => (
              <div key={item.author} className="jl-testimonial-card">
                <div>
                  <div className="jl-stars mb-3" aria-label="5 out of 5 stars">
                    ★★★★★
                  </div>
                  <p style={{ fontSize: '15.5px', color: '#262262', lineHeight: 1.65 }}>
                    “{item.quote}”
                  </p>
                </div>
                <div className="pt-3 border-top">
                  <strong className="d-block" style={{ color: '#262262', fontSize: '15px' }}>
                    {item.author}
                  </strong>
                  <span style={{ fontSize: '13px', color: '#525475' }}>{item.role}</span>
                </div>
              </div>
            ))}
          </div>

          <div className="jl-grid-2">
            <article className="jl-pillar-card d-flex flex-column justify-content-between">
              <div>
                <span className="jl-eyebrow mb-2">Travel Insights · 14/07/2025</span>
                <h3 className="jl-h3 mb-2">KMeaters Cycling Team — Arcalis Tour</h3>
                <p style={{ fontSize: '15px', color: '#525475' }}>
                  The KMeaters cycling team completed a smooth and memorable international tour in Arcalis, backed by
                  Joyland Travel &amp; Tours’ coordinated ticketing and logistics.
                </p>
              </div>
              <Link href="/travel-packages" className="jl-link-arrow">
                Explore Group Travel →
              </Link>
            </article>

            <article className="jl-pillar-card d-flex flex-column justify-content-between">
              <div>
                <span className="jl-eyebrow jl-eyebrow--gold mb-2">Agency News · 18/07/2025</span>
                <h3 className="jl-h3 mb-2">Joyland Travel &amp; Tours — Licensed Global Desk</h3>
                <p style={{ fontSize: '15px', color: '#525475' }}>
                  Delivering dependable airline ticketing, curated European &amp; regional tours, and dedicated 24/7
                  traveler care from our Bahadurabad, Karachi head office worldwide.
                </p>
              </div>
              <Link href="/about" className="jl-link-arrow">
                Read About Us →
              </Link>
            </article>
          </div>
        </div>
      </section>

      {/* 8. Travel FAQs Accordion */}
      <section className="jl-section jl-section--white" id="travel-faqs">
        <div className="jl-container">
          <div className="jl-section-header jl-section-header--center">
            <span className="jl-eyebrow">Travel FAQs</span>
            <h2 className="jl-h2">
              Got Questions? <span className="jl-text-accent">Here Are the Answers</span>
            </h2>
          </div>

          <div className="jl-faq-list">
            {FAQS.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={faq.q} className={`jl-faq-item${isOpen ? ' is-open' : ''}`}>
                  <button
                    type="button"
                    className="jl-faq-trigger"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                  >
                    <span>{faq.q}</span>
                    <span
                      aria-hidden="true"
                      style={{
                        width: '32px',
                        height: '32px',
                        borderRadius: '50%',
                        background: isOpen ? '#262262' : '#fef8ed',
                        color: isOpen ? '#fff' : '#262262',
                        display: 'inline-flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        flexShrink: 0,
                      }}
                    >
                      {isOpen ? '−' : '+'}
                    </span>
                  </button>
                  {isOpen && <div className="jl-faq-body">{faq.a}</div>}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 9. Pre-Footer Conversion CTA Banner */}
      <section className="jl-section jl-section--cream" style={{ paddingTop: '24px' }}>
        <div className="jl-container">
          <div className="jl-cta-banner">
            <div style={{ maxWidth: '640px' }}>
              <span className="jl-eyebrow jl-eyebrow--light">Start Your Journey Today</span>
              <h2 className="jl-h2 text-white mb-2">Ready to Plan Your Next Trip?</h2>
              <p className="mb-0" style={{ color: 'rgba(254, 248, 237, 0.85)', fontSize: '16px' }}>
                Speak directly with our Karachi travel consultants or submit a custom booking request online in under 2
                minutes.
              </p>
            </div>
            <div className="d-flex flex-wrap gap-3">
              <Link href="/plan-your-trip" className="jl-btn jl-btn--gold">
                Plan Your Trip →
              </Link>
              <a
                href="https://wa.me/923343761321"
                target="_blank"
                rel="noopener noreferrer"
                className="jl-btn jl-btn--outline-light"
              >
                WhatsApp 0334-3761321
              </a>
            </div>
          </div>
        </div>
      </section>

      <SiteFooter />
    </PageShell>
  );
}
