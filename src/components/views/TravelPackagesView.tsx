'use client';

import React, { useRef, useState } from 'react';
import Link from 'next/link';
import PageShell from '@/components/PageShell';
import SiteHeader from '@/components/SiteHeader';
import SiteFooter from '@/components/SiteFooter';
import type { PackageFilterOptions, TravelPackage } from '@/types/travel';

interface TravelPackagesViewProps {
  initialPackages: TravelPackage[];
  allPackages?: TravelPackage[];
  initialFilterOptions: PackageFilterOptions;
  initialFilters?: {
    category?: string;
    style?: string;
    destination?: string;
    duration?: string;
  };
}

const PER_PAGE = 6;

export default function TravelPackagesView({
  initialPackages,
  allPackages,
  initialFilterOptions,
  initialFilters,
}: TravelPackagesViewProps) {
  const resultsRef = useRef<HTMLElement | null>(null);
  const fallbackPool = allPackages && allPackages.length > 0 ? allPackages : initialPackages;

  const [packages, setPackages] = useState<TravelPackage[]>(initialPackages);
  const [filterOptions, setFilterOptions] = useState<PackageFilterOptions>(initialFilterOptions);
  const [category, setCategory] = useState(initialFilters?.category || '');
  const [style, setStyle] = useState(initialFilters?.style || '');
  const [destination, setDestination] = useState(initialFilters?.destination || '');
  const [duration, setDuration] = useState(initialFilters?.duration || '');
  const [visibleLimit, setVisibleLimit] = useState(PER_PAGE);
  const [loading, setLoading] = useState(false);
  const [activePackage, setActivePackage] = useState<TravelPackage | null>(null);

  const displayedPackages = packages.slice(0, visibleLimit);
  const hasMorePackages = packages.length > visibleLimit;

  const applyFilterValues = async (next: {
    category: string;
    style: string;
    destination: string;
    duration: string;
  }) => {
    setLoading(true);
    setVisibleLimit(PER_PAGE);

    try {
      const qs = new URLSearchParams();
      if (next.category) qs.set('category', next.category);
      if (next.style) qs.set('style', next.style);
      if (next.destination) qs.set('destination', next.destination);
      if (next.duration) qs.set('duration', next.duration);

      const res = await fetch(`/api/packages?${qs.toString()}`);
      if (res.ok) {
        const data = await res.json();
        setPackages(data.packages || []);
        if (data.filterOptions) setFilterOptions(data.filterOptions);
      } else {
        setPackages(
          fallbackPool.filter(
            (pkg) =>
              (!next.category || pkg.categorySlug === next.category) &&
              (!next.style || pkg.styleSlug === next.style) &&
              (!next.destination || pkg.destination === next.destination) &&
              (!next.duration || pkg.duration === next.duration)
          )
        );
      }
    } catch {
      setPackages(
        fallbackPool.filter(
          (pkg) =>
            (!next.category || pkg.categorySlug === next.category) &&
            (!next.style || pkg.styleSlug === next.style) &&
            (!next.destination || pkg.destination === next.destination) &&
            (!next.duration || pkg.duration === next.duration)
        )
      );
    } finally {
      setLoading(false);
    }
  };

  const handleFilterSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await applyFilterValues({ category, style, destination, duration });
    resultsRef.current?.scrollIntoView({ block: 'start' });
  };

  const handleResetFilters = async () => {
    setCategory('');
    setStyle('');
    setDestination('');
    setDuration('');
    await applyFilterValues({ category: '', style: '', destination: '', duration: '' });
  };

  return (
    <PageShell bodyClass="jl-site">
      <SiteHeader showPlanYourTrip={false} />

      {/* Inner Hero */}
      <section className="jl-page-hero">
        <div className="jl-container">
          <div className="jl-page-hero-grid">
            <div>
              <span className="jl-eyebrow jl-eyebrow--light">Travel Packages · Joyland Travel &amp; Tours</span>
              <h1 className="jl-h1 text-white">
                Discover Your Next <span className="jl-text-accent">Adventure</span> With Us
              </h1>
              <p className="jl-hero-sub">
                Thoughtfully planned group tours, spiritual Umrah journeys, and tailor-made holidays with trusted hotel
                partners, flights, and end-to-end support from Karachi.
              </p>
              <div className="d-flex flex-wrap gap-3">
                <Link href="/plan-your-trip?option=Tailor-Made%20Trip" className="jl-btn jl-btn--gold">
                  Request Custom Package →
                </Link>
                <a href="https://wa.me/923343761321" target="_blank" rel="noopener noreferrer" className="jl-btn jl-btn--outline-light">
                  WhatsApp Desk
                </a>
              </div>
            </div>

            <div className="jl-page-hero-media">
              <img src="/assets/images/travel-packages/hero-square.jpg" alt="Scenic tour destination" />
              <img src="/assets/images/travel-packages/hero-portrait.jpg" alt="Cultural landmark" />
              <img
                src="/assets/images/travel-packages/hero-landscape.jpg"
                alt="Curated travel itinerary"
                style={{ gridColumn: 'span 2', height: '150px' }}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Filter Panel */}
      <div className="jl-container">
        <section className="jl-filter-panel" aria-label="Filter travel packages">
          <form onSubmit={handleFilterSubmit}>
            <div className="jl-filter-grid">
              <div>
                <label htmlFor="pkg-category" className="jl-field-label">
                  Category
                </label>
                <select
                  id="pkg-category"
                  className="jl-select"
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                >
                  <option value="">All Categories</option>
                  {filterOptions.categories.map((c) => (
                    <option key={c.value} value={c.value}>
                      {c.label}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="pkg-style" className="jl-field-label">
                  Travel Style
                </label>
                <select
                  id="pkg-style"
                  className="jl-select"
                  value={style}
                  onChange={(e) => setStyle(e.target.value)}
                >
                  <option value="">All Styles</option>
                  {filterOptions.styles.map((s) => (
                    <option key={s.value} value={s.value}>
                      {s.label}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="pkg-destination" className="jl-field-label">
                  Destination
                </label>
                <select
                  id="pkg-destination"
                  className="jl-select"
                  value={destination}
                  onChange={(e) => setDestination(e.target.value)}
                >
                  <option value="">All Destinations</option>
                  {filterOptions.destinations.map((d) => (
                    <option key={d} value={d}>
                      {d}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="pkg-duration" className="jl-field-label">
                  Duration
                </label>
                <select
                  id="pkg-duration"
                  className="jl-select"
                  value={duration}
                  onChange={(e) => setDuration(e.target.value)}
                >
                  <option value="">All Durations</option>
                  {filterOptions.durations.map((dur) => (
                    <option key={dur} value={dur}>
                      {dur}
                    </option>
                  ))}
                </select>
              </div>

              <div className="d-flex gap-2">
                <button type="submit" className="jl-btn jl-btn--primary" disabled={loading} style={{ minHeight: '49px' }}>
                  {loading ? 'Filtering...' : 'Filter'}
                </button>
                {(category || style || destination || duration) && (
                  <button
                    type="button"
                    onClick={handleResetFilters}
                    className="jl-btn jl-btn--outline"
                    style={{ minHeight: '49px' }}
                  >
                    Reset
                  </button>
                )}
              </div>
            </div>
          </form>
        </section>
      </div>

      {/* Package Grid */}
      <section ref={resultsRef} id="travel-packages" className="jl-section jl-section--cream" style={{ paddingTop: '56px' }}>
        <div className="jl-container">
          <div className="jl-section-header">
            <div>
              <span className="jl-eyebrow">Available Itineraries</span>
              <h2 className="jl-h2">
                Curated Travel <span className="jl-text-accent">Packages</span>
              </h2>
            </div>
            <div style={{ fontSize: '14px', fontWeight: 600, color: '#525475' }}>
              Showing {displayedPackages.length} of {packages.length} packages
            </div>
          </div>

          {displayedPackages.length === 0 ? (
            <div className="jl-pillar-card text-center py-5">
              <h3 className="jl-h3 mb-2">No packages match your selected filters</h3>
              <p className="jl-lead mb-4">
                Try clearing your filters or request a custom itinerary tailored to your exact dates and destination.
              </p>
              <div className="d-flex justify-content-center flex-wrap gap-3">
                <button type="button" onClick={handleResetFilters} className="jl-btn jl-btn--outline">
                  Show All Packages
                </button>
                <Link href="/plan-your-trip?option=Tailor-Made%20Trip" className="jl-btn jl-btn--primary">
                  Request Custom Trip →
                </Link>
              </div>
            </div>
          ) : (
            <div className="jl-grid-3">
              {displayedPackages.map((pkg, idx) => (
                <article key={pkg.id} className="jl-pkg-card">
                  <div className="jl-pkg-media">
                    <img src={pkg.imageUrl} alt={pkg.title} />
                    <div className="jl-pkg-badges">
                      <span className="jl-badge">
                        {pkg.orderNumber || String(idx + 1).padStart(2, '0')} · {pkg.category}
                      </span>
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
                        <strong>Months</strong>
                        {pkg.months || 'Flexible'}
                      </span>
                      <span>
                        <strong>Physical Level</strong>
                        {pkg.physicalLevel || 'Suitable for All'}
                      </span>
                    </div>
                    <div className="jl-pkg-footer">
                      <div className="jl-pkg-price">
                        {typeof pkg.pricePerPerson === 'number'
                          ? `From €${pkg.pricePerPerson.toLocaleString()}`
                          : 'Price on Request'}
                        <small>{pkg.departures[0] ? `Next: ${pkg.departures[0]}` : 'Custom Departures'}</small>
                      </div>
                      <div className="d-flex gap-2">
                        <button
                          type="button"
                          onClick={() => setActivePackage(pkg)}
                          className="jl-btn jl-btn--outline jl-btn--sm"
                        >
                          Details
                        </button>
                        <Link
                          href={`/plan-your-trip?option=Travel%20Package&ID=${encodeURIComponent(pkg.id)}`}
                          className="jl-btn jl-btn--primary jl-btn--sm"
                        >
                          Book →
                        </Link>
                      </div>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}

          {hasMorePackages && (
            <div className="text-center mt-5">
              <button
                type="button"
                className="jl-btn jl-btn--outline"
                onClick={() => setVisibleLimit((prev) => prev + PER_PAGE)}
              >
                Load More Travel Packages ({packages.length - visibleLimit} remaining)
              </button>
            </div>
          )}
        </div>
      </section>

      {/* Tailor-Made CTA */}
      <section className="jl-section jl-section--white">
        <div className="jl-container">
          <div className="jl-cta-banner">
            <div style={{ maxWidth: '640px' }}>
              <span className="jl-eyebrow jl-eyebrow--light">Bespoke Planning</span>
              <h2 className="jl-h2 text-white mb-2">Looking for Umrah, Baku, Thailand, or Custom Group Dates?</h2>
              <p className="mb-0" style={{ color: 'rgba(254,248,237,0.84)', fontSize: '15.5px' }}>
                Share your destination, travel dates, and hotel preferences and our Karachi consultants will prepare a
                tailor-made quotation.
              </p>
            </div>
            <Link href="/plan-your-trip?option=Tailor-Made%20Trip" className="jl-btn jl-btn--gold">
              Plan Custom Trip →
            </Link>
          </div>
        </div>
      </section>

      {/* Quick Details Modal */}
      {activePackage && (
        <div
          className="jl-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="pkg-modal-title"
          onClick={() => setActivePackage(null)}
        >
          <div className="jl-modal-card" onClick={(e) => e.stopPropagation()}>
            <div style={{ position: 'relative', height: '260px', overflow: 'hidden' }}>
              <img
                src={activePackage.imageUrl}
                alt={activePackage.title}
                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
              />
              <button
                type="button"
                aria-label="Close package details"
                onClick={() => setActivePackage(null)}
                style={{
                  position: 'absolute',
                  top: '16px',
                  right: '16px',
                  width: '40px',
                  height: '40px',
                  borderRadius: '50%',
                  border: 0,
                  background: '#ffffff',
                  color: '#262262',
                  fontWeight: 700,
                  cursor: 'pointer',
                  boxShadow: '0 8px 20px rgba(0,0,0,0.2)',
                }}
              >
                ✕
              </button>
            </div>
            <div className="p-4 p-md-5">
              <div className="d-flex flex-wrap gap-2 mb-2">
                <span className="jl-eyebrow mb-0">{activePackage.category}</span>
                <span className="jl-eyebrow jl-eyebrow--gold mb-0">{activePackage.duration}</span>
              </div>
              <h2 id="pkg-modal-title" className="jl-h2 mb-3" style={{ fontSize: '28px' }}>
                {activePackage.title}
              </h2>
              <p style={{ color: '#525475', fontSize: '15.5px', lineHeight: 1.7 }}>{activePackage.description}</p>

              <div className="row g-3 my-3 p-3" style={{ background: '#fef8ed', borderRadius: '16px' }}>
                <div className="col-6 col-md-4">
                  <strong className="d-block" style={{ fontSize: '12px', color: '#525475' }}>
                    DESTINATION
                  </strong>
                  <span style={{ fontWeight: 600 }}>{activePackage.destination}</span>
                </div>
                <div className="col-6 col-md-4">
                  <strong className="d-block" style={{ fontSize: '12px', color: '#525475' }}>
                    STYLE
                  </strong>
                  <span style={{ fontWeight: 600 }}>{activePackage.style}</span>
                </div>
                <div className="col-6 col-md-4">
                  <strong className="d-block" style={{ fontSize: '12px', color: '#525475' }}>
                    PHYSICAL LEVEL
                  </strong>
                  <span style={{ fontWeight: 600 }}>{activePackage.physicalLevel}</span>
                </div>
                <div className="col-6 col-md-4">
                  <strong className="d-block" style={{ fontSize: '12px', color: '#525475' }}>
                    MONTHS
                  </strong>
                  <span style={{ fontWeight: 600 }}>{activePackage.months}</span>
                </div>
                <div className="col-12 col-md-8">
                  <strong className="d-block" style={{ fontSize: '12px', color: '#525475' }}>
                    DEPARTURES
                  </strong>
                  <span style={{ fontWeight: 600 }}>
                    {activePackage.departures.length > 0 ? activePackage.departures.join(', ') : 'Flexible on request'}
                  </span>
                </div>
              </div>

              <div className="d-flex flex-wrap align-items-center justify-content-between gap-3 pt-2">
                <div>
                  <div style={{ fontSize: '12px', color: '#525475' }}>RATE</div>
                  <div style={{ fontSize: '22px', fontWeight: 700, color: '#262262' }}>
                    {typeof activePackage.pricePerPerson === 'number'
                      ? `From €${activePackage.pricePerPerson.toLocaleString()} / person`
                      : 'Price on Request'}
                  </div>
                </div>
                <div className="d-flex flex-wrap gap-2">
                  {activePackage.brochureUrl && (
                    <a
                      href={activePackage.brochureUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="jl-btn jl-btn--outline"
                    >
                      Brochure PDF ↗
                    </a>
                  )}
                  <Link
                    href={`/plan-your-trip?option=Travel%20Package&ID=${encodeURIComponent(activePackage.id)}`}
                    className="jl-btn jl-btn--primary"
                  >
                    Reserve Now →
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      <SiteFooter />
    </PageShell>
  );
}
