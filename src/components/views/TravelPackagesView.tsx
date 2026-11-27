'use client';

import React, { useRef, useState } from 'react';
import Link from 'next/link';
import PageShell from '@/components/PageShell';
import SiteHeader from '@/components/SiteHeader';
import SiteFooter from '@/components/SiteFooter';
import type { PackageFilterOptions, TravelPackage } from '@/types/travel';

interface TravelPackagesViewProps {
  initialPackages: TravelPackage[];
  initialFilterOptions: PackageFilterOptions;
}

const PER_PAGE = 6;

function PlanTripArrowSvg({ maskId }: { maskId: string }) {
  return (
    <span className="arrow-wrapper position-relative">
      <svg className="hole" width="69" height="69" viewBox="0 0 69 69" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path
          opacity="0.8"
          d="M34.2568 0C53.2876 0 68.7156 15.4273 68.7158 34.458C68.7158 53.4889 53.2877 68.917 34.2568 68.917H0V0H34.2568ZM33.5908 5.23438C17.545 5.23442 4.53733 18.3181 4.53711 34.458C4.53711 50.5981 17.5448 63.6826 33.5908 63.6826C49.6369 63.6826 62.6445 50.5981 62.6445 34.458C62.6443 18.3181 49.6367 5.23438 33.5908 5.23438Z"
          fill="#fff"
        />
      </svg>
      <span className="border-radius-50 arrow position-absolute overflow-hidden">
        <svg className="arrow-inner" width="47" height="47" viewBox="0 0 47 47" fill="none" xmlns="http://www.w3.org/2000/svg">
          <circle className="first-circle" opacity="0.8" cx="23.2569" cy="23.4587" r="23.2594" fill="" />
          <mask id={maskId} style={{ maskType: 'alpha' }} maskUnits="userSpaceOnUse" x="-1" y="0" width="48" height="47">
            <circle cx="23.2569" cy="23.4587" r="23.2594" fill="#fff" />
          </mask>
          <g mask={`url(#${maskId})`}>
            <path
              d="M12.0702 33.1173C12.0754 32.9698 12.1398 32.8323 12.2475 32.7331L31.9692 13.7866L24.3096 13.6331C24.1576 13.6322 24.0112 13.5698 23.9055 13.4597C23.7997 13.3496 23.7432 13.2009 23.7485 13.049C23.7613 12.7386 24.0218 12.4949 24.3322 12.5055L33.267 12.6846C33.3288 12.6748 33.3927 12.6761 33.4542 12.6884L33.9166 12.6976L33.9073 13.1623C33.9171 13.2242 33.9159 13.2859 33.9036 13.3473L33.7245 22.2821C33.7226 22.4847 33.6131 22.672 33.4349 22.772C33.2566 22.8698 33.0408 22.8654 32.8667 22.7606C32.6926 22.6536 32.5906 22.462 32.5969 22.2595L32.7505 14.5998L13.0288 33.5463C12.8625 33.7104 12.6148 33.7539 12.403 33.6593C12.189 33.5647 12.0567 33.3505 12.0702 33.1173Z"
              fill="#262262"
            />
            <path
              d="M-16.3581 59.8224C-16.353 59.6748 -16.2885 59.5373 -16.1808 59.4382L3.54089 40.4917L-4.11874 40.3381C-4.27074 40.3373 -4.41711 40.2749 -4.52286 40.1648C-4.62861 40.0547 -4.68511 39.906 -4.67986 39.7541C-4.66703 39.4437 -4.40657 39.1999 -4.09613 39.2106L4.83863 39.3897C4.90051 39.3799 4.96438 39.3812 5.02583 39.3934L5.48831 39.4027L5.47899 39.8674C5.48877 39.9293 5.48753 39.9909 5.47529 40.0524L5.29616 48.9871C5.2943 49.1898 5.1848 49.3771 5.00654 49.4771C4.82832 49.5748 4.61249 49.5705 4.43834 49.4657C4.26423 49.3586 4.16232 49.1671 4.16858 48.9645L4.32214 41.3049L-15.3995 60.2514C-15.5659 60.4155 -15.8135 60.459 -16.0253 60.3644C-16.2393 60.2698 -16.3716 60.0556 -16.3581 59.8224Z"
              fill="#262262"
            />
          </g>
        </svg>
      </span>
    </span>
  );
}

export default function TravelPackagesView({
  initialPackages,
  initialFilterOptions,
}: TravelPackagesViewProps) {
  const filtersRef = useRef<HTMLElement | null>(null);
  const [packages, setPackages] = useState<TravelPackage[]>(initialPackages);
  const [filterOptions, setFilterOptions] = useState<PackageFilterOptions>(initialFilterOptions);
  const [category, setCategory] = useState('');
  const [style, setStyle] = useState('');
  const [destination, setDestination] = useState('');
  const [duration, setDuration] = useState('');
  const [visibleLimit, setVisibleLimit] = useState(PER_PAGE);
  const [loading, setLoading] = useState(false);
  const [clickedLoadMore, setClickedLoadMore] = useState(false);

  const displayedPackages = packages.slice(0, visibleLimit);
  const hasMorePackages = packages.length > visibleLimit;
  const loadedAll = clickedLoadMore || (packages.length > PER_PAGE && !hasMorePackages);

  const handleFilterSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setClickedLoadMore(false);
    setVisibleLimit(PER_PAGE);

    try {
      const qs = new URLSearchParams();
      if (category) qs.set('category', category);
      if (style) qs.set('style', style);
      if (destination) qs.set('destination', destination);
      if (duration) qs.set('duration', duration);

      const res = await fetch(`/api/packages?${qs.toString()}`);
      if (res.ok) {
        const data = await res.json();
        setPackages(data.packages || []);
        if (data.filterOptions) setFilterOptions(data.filterOptions);
      } else {
        setPackages(
          initialPackages.filter(
            (pkg) =>
              (!category || pkg.categorySlug === category) &&
              (!style || pkg.styleSlug === style) &&
              (!destination || pkg.destination === destination) &&
              (!duration || pkg.duration === duration)
          )
        );
      }
    } catch {
      setPackages(
        initialPackages.filter(
          (pkg) =>
            (!category || pkg.categorySlug === category) &&
            (!style || pkg.styleSlug === style) &&
            (!destination || pkg.destination === destination) &&
            (!duration || pkg.duration === duration)
        )
      );
    } finally {
      setLoading(false);
      setTimeout(() => {
        if (window.ScrollTrigger) window.ScrollTrigger.refresh();
        filtersRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 50);
    }
  };

  const handleLoadMore = (e: React.MouseEvent) => {
    e.preventDefault();
    if (loadedAll) return;
    if (hasMorePackages) {
      setVisibleLimit((prev) => prev + PER_PAGE);
      if (visibleLimit + PER_PAGE >= packages.length) {
        setClickedLoadMore(true);
      }
      setTimeout(() => {
        if (window.ScrollTrigger) window.ScrollTrigger.refresh();
      }, 60);
    } else {
      setClickedLoadMore(true);
    }
  };

  return (
    <PageShell bodyClass="wp-singular page-template page-template-template-travel-packages page-template-template-travel-packages-php page page-id-678 wp-custom-logo wp-theme-columbus-travel">
      <SiteHeader showPlanYourTrip={false} />

      <section id="inner-hero" className="pad-30 pad-sm-20 mt-170 position-relative">
        <div className="inner d-flex h-100 align-items-center justify-content-center position-relative">
          <div className="fit-img inner-hero-square position-absolute start-0 reveal reveal-left">
            <picture>
              <source srcSet="/assets/images/travel-packages/hero-square.jpg.webp" type="image/webp" />
              <img width={230} height={230} src="/assets/images/travel-packages/hero-square.jpg" className="" alt="" decoding="async" />
            </picture>
          </div>
          <div className="fit-img inner-hero-landscape position-absolute reveal reveal-top">
            <picture>
              <source srcSet="/assets/images/travel-packages/hero-landscape.jpg.webp" type="image/webp" />
              <img width={350} height={135} src="/assets/images/travel-packages/hero-landscape.jpg" className="" alt="" decoding="async" />
            </picture>
          </div>
          <div className="fit-img inner-hero-portrait position-absolute end-0 reveal reveal-right">
            <img width={233} height={487} src="/assets/images/travel-packages/hero-portrait.jpg" className="" alt="" decoding="async" />
          </div>
          <div className="content text-center reveal reveal-bottom">
            <h2 className="text-26 font-600 c-light-blue mb-lg-5 mb-3">Travel Packages</h2>
            <div className="desc mt-50 text-60 font-500 c-dark-blue">
              <p>
                Discover Your <span style={{ color: '#379eda' }}>Next Adventure </span>With
                <br />
                Our <span style={{ color: '#379eda' }}>Tailor-Made</span> Travel Packages
              </p>
              <p>&nbsp;</p>
            </div>
          </div>
        </div>
      </section>

      <main id="travel-packages" className="pad-inline-40 position-relative">
        <section id="travel-packages-intro" className="position-relative">
          <div className="container-fluid px-0 pad-block-50">
            <div className="row">
              <div className="col-lg-6 col-12">
                <div className="text-30 font-400 c-dark-blue reveal">
                  <p>
                    Every journey begins with a <span style={{ color: '#379eda' }}>spark of curiosity</span>, and we’re here to turn that spark into an unforgettable experience.
                  </p>
                  <p>
                    Our curated packages bring together thoughtfully-planned itineraries, trusted partners, and exceptional value, all designed to help you explore the world with ease.
                  </p>
                  <p>
                    Whether you’re dreaming of a relaxing escape, an adventure filled getaway, or a once in a lifetime journey, our flexible options, dedicated support, and seamless coordination ensure every trip is smooth, stress free, and tailored to you.
                  </p>
                  <p>&nbsp;</p>
                </div>
              </div>
            </div>
            <div className="row justify-content-lg-end justify-content-start">
              <div className="col-12">
                <div className="text-22 font-400 c-dark-blue reveal text-lg-end text-start small-service">
                  <p>
                    Explore <span style={{ color: '#379eda' }}>our travel packages</span> and start planning
                    <br />
                    your next <span style={{ color: '#379eda' }}>unforgettable experience</span> with confidence.
                  </p>
                  <p>&nbsp;</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section ref={filtersRef} id="travel-packages-filters" className="position-relative py-5 mb-5 has-borders">
          <div className="container-fluid">
            <div className="row">
              <div className="col-12 col-lg-9">
                <div className="travel-packages-filters-wrapper">
                  <form method="get" action="#travel-packages-filters" className="travel-packages-filters d-flex flex-wrap gap-3" onSubmit={handleFilterSubmit}>
                    <div className="filters-select-wrapper">
                      <select name="category" className="filters-select" value={category} onChange={(e) => setCategory(e.target.value)}>
                        <option value="">All Categories</option>
                        {filterOptions.categories.map((c) => (
                          <option key={c.value} value={c.value}>
                            {c.label}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div className="filters-select-wrapper">
                      <select name="tag" className="filters-select" value={style} onChange={(e) => setStyle(e.target.value)}>
                        <option value="">All Styles</option>
                        {filterOptions.styles.map((s) => (
                          <option key={s.value} value={s.value}>
                            {s.label}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div className="filters-select-wrapper">
                      <select name="destination" className="filters-select" value={destination} onChange={(e) => setDestination(e.target.value)}>
                        <option value="">All Destinations</option>
                        {filterOptions.destinations.map((d) => (
                          <option key={d} value={d}>
                            {d}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div className="filters-select-wrapper">
                      <select name="duration" className="filters-select" value={duration} onChange={(e) => setDuration(e.target.value)}>
                        <option value="">All Durations</option>
                        {filterOptions.durations.map((dur) => (
                          <option key={dur} value={dur}>
                            {dur}
                          </option>
                        ))}
                      </select>
                    </div>
                    <button id="filters-submit" type="submit" className="d-inline-flex ms-lg-3 button-wrapper style2" disabled={loading}>
                      <span className="button line-height1 d-flex align-items-center justify-content-center position-relative text-18 c-dark-blue font-500 reset-filters">
                        {loading ? 'Filtering...' : 'Filter'}
                      </span>
                      <span className="arrow-wrapper position-relative">
                        <span className="border-radius-50 arrow position-absolute overflow-hidden">
                          <svg width="32" height="31" viewBox="0 0 32 31" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path
                              d="M0.128623 29.7035C0.135944 29.4942 0.227379 29.2991 0.380241 29.1584L28.3609 2.2776L17.4936 2.05973C17.2779 2.05853 17.0703 1.96997 16.9203 1.8138C16.7702 1.65762 16.6901 1.44659 16.6975 1.23105C16.7157 0.790673 17.0852 0.444861 17.5257 0.459942L30.2021 0.714079C30.2899 0.70021 30.3805 0.702027 30.4677 0.719403L31.1239 0.732558L31.1107 1.39185C31.1245 1.47965 31.1228 1.56714 31.1054 1.65431L30.8513 14.3308C30.8486 14.6183 30.6933 14.884 30.4404 15.0258C30.1875 15.1646 29.8813 15.1584 29.6342 15.0097C29.3872 14.8578 29.2426 14.5861 29.2515 14.2987L29.4693 3.43138L1.48866 30.3122C1.25268 30.545 0.901353 30.6068 0.600836 30.4726C0.297195 30.3383 0.109484 30.0345 0.128623 29.7035Z"
                              fill="#fff"
                            />
                          </svg>
                        </span>
                      </span>
                    </button>
                  </form>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="travel-packages" className="position-relative">
          <div className="container-fluid">
            <div className="row">
              <div className="col-12">
                <h2 className="text-60 font-500 c-dark-blue text-uppercase reveal">Travel Packages</h2>
              </div>
            </div>
          </div>

          <div className="travel-packages-list w-100 ">
            {displayedPackages.length === 0 ? (
              <div className="container-fluid px-0 pad-block-80">
                <p className="text-24 c-dark-blue font-400">No travel packages match your selected filters.</p>
              </div>
            ) : (
              displayedPackages.map((pkg, idx) => (
                <div
                  key={pkg.id}
                  className="container-fluid px-0 pad-block-80 "
                  data-category={pkg.categorySlug}
                  data-tag={pkg.styleSlug}
                  data-destination={pkg.destination}
                  data-duration={pkg.duration}
                >
                  <div className="row justify-content-between">
                    <div className="col-12 col-lg-7">
                      <div className="text-20 font-600 mb-4 c-light-blue ">
                        <h3>
                          <span className="me-3">{pkg.orderNumber || String(idx + 1).padStart(2, '0')}</span>
                          {pkg.title}
                        </h3>
                      </div>
                      <div className="small font-400 c-dark-blue">
                        <p className="wp-block-paragraph">{pkg.description}</p>
                      </div>

                      <Link
                        href={`/plan-your-trip?option=Travel%20Package&ID=${encodeURIComponent(pkg.id)}`}
                        className="d-flex button-wrapper mb-4 mb-lg-0 "
                      >
                        <span className="button line-height1 d-flex align-items-center justify-content-center position-relative text-18 c-dark-blue font-500">
                          PLAN YOUR TRIP
                        </span>
                        <PlanTripArrowSvg maskId={`mask0_589_860_tp_${pkg.id}`} />
                      </Link>
                    </div>
                    <div className="col-12 col-lg-4 d-flex justify-content-start justify-content-lg-end">
                      <div className="small-img fit-img overflow-hidden">
                        {pkg.webpUrl ? (
                          <picture>
                            <source srcSet={pkg.webpUrl} type="image/webp" />
                            <img width={444} height={274} src={pkg.imageUrl} className=" wp-post-image" alt={pkg.title} decoding="async" />
                          </picture>
                        ) : (
                          <img width={444} height={274} src={pkg.imageUrl} className=" wp-post-image" alt={pkg.title} decoding="async" />
                        )}
                      </div>
                    </div>
                  </div>

                  <div className="row mt-4 mt-lg-5 mx-0 bg-dark-blue mb-3 border-bottom">
                    <div className="col-12 col-lg-4 py-3 c-offwhite text-24 font-400">
                      <p className="mb-0">
                        <strong>Category: </strong>
                        {pkg.category}
                      </p>
                    </div>
                    <div className="col-12 col-lg-4 py-3 c-offwhite text-24 font-400">
                      <p className="mb-0">
                        <strong>Style: </strong>
                        {pkg.style}
                      </p>
                    </div>
                    {typeof pkg.pricePerPerson === 'number' && (
                      <div className="col-12 col-lg-4 py-3 c-offwhite text-24 font-400">
                        <p className="mb-0">
                          <strong>Price: </strong>
                          From €{pkg.pricePerPerson.toLocaleString()} / person
                        </p>
                      </div>
                    )}
                  </div>

                  <div className="row mx-0">
                    <div className="col-12 col-lg-4 border-bottom pb-3 mb-3">
                      <div className="align-items-start travel-package-info additional-text-1 text-22 font-400 c-dark-blue line-height1-5">
                        <p className="mb-0">
                          <strong>Destination: </strong>
                          <br />
                          {pkg.destination}
                        </p>
                      </div>
                    </div>
                    <div className="col-12 col-lg-4 border-bottom pb-3 mb-3">
                      <div className="align-items-start travel-package-info additional-text-2 text-22 font-400 c-dark-blue line-height1-5">
                        <p className="mb-0">
                          <strong>Durations: </strong>
                          <br />
                          {pkg.duration}
                        </p>
                      </div>
                    </div>
                    <div className="col-12 col-lg-4 border-bottom pb-3 mb-3">
                      <div className="align-items-start travel-package-info additional-text-3 text-22 font-400 c-dark-blue line-height1-5">
                        <p className="mb-0">
                          <strong>Physical Level: </strong>
                          <br />
                          {pkg.physicalLevel}
                        </p>
                      </div>
                    </div>
                    <div className="col-12 col-lg-4 mb-3">
                      <div className="align-items-start travel-package-info additional-text-4 text-22 font-400 c-dark-blue line-height1-5">
                        <p className="mb-0">
                          <strong>Months: </strong>
                        </p>
                        {pkg.months}
                      </div>
                    </div>
                    <div className="col-12 col-lg-4 mb-3">
                      <div className="align-items-start travel-package-info additional-text-5 text-22 font-400 c-dark-blue line-height1-5">
                        <p className="mb-0">
                          <strong>Departures: </strong>
                        </p>
                        <ul className="package-departures">
                          {pkg.departures.map((dep, depIdx) => (
                            <li key={`${dep}-${depIdx}`}>{dep}</li>
                          ))}
                        </ul>
                      </div>
                    </div>
                    <div className="col-12 col-lg-4 mb-3">
                      <div className="align-items-start travel-package-info additional-text-6 text-22 font-400 c-dark-blue line-height1-5">
                        {pkg.brochureUrl && (
                          <a href={pkg.brochureUrl} className="d-flex button-wrapper style2" target="_blank" rel="noopener noreferrer">
                            <span className="button line-height1 d-flex align-items-center justify-content-center position-relative text-18 c-dark-blue font-500">
                              Package Brochure
                            </span>
                            <span className="arrow-wrapper position-relative">
                              <span className="border-radius-50 arrow position-absolute overflow-hidden">
                                <svg width="32" height="31" viewBox="0 0 32 31" fill="none" xmlns="http://www.w3.org/2000/svg">
                                  <path
                                    d="M0.128623 29.7035C0.135944 29.4942 0.227379 29.2991 0.380241 29.1584L28.3609 2.2776L17.4936 2.05973C17.2779 2.05853 17.0703 1.96997 16.9203 1.8138C16.7702 1.65762 16.6901 1.44659 16.6975 1.23105C16.7157 0.790673 17.0852 0.444861 17.5257 0.459942L30.2021 0.714079C30.2899 0.70021 30.3805 0.702027 30.4677 0.719403L31.1239 0.732558L31.1107 1.39185C31.1245 1.47965 31.1228 1.56714 31.1054 1.65431L30.8513 14.3308C30.8486 14.6183 30.6933 14.884 30.4404 15.0258C30.1875 15.1646 29.8813 15.1584 29.6342 15.0097C29.3872 14.8578 29.2426 14.5861 29.2515 14.2987L29.4693 3.43138L1.48866 30.3122C1.25268 30.545 0.901353 30.6068 0.600836 30.4726C0.297195 30.3383 0.109484 30.0345 0.128623 29.7035Z"
                                    fill="#fff"
                                  />
                                </svg>
                              </span>
                            </span>
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>

          <div className="container-fluid">
            <div className="row">
              <div className="col-12">
                <div className="load-more-jobs text-center mt-100 mb-100 reveal reveal-bottom">
                  <div className="more-travel-packages-btn">
                    <a
                      href="#travel-packages"
                      className={`more-jobs-btn d-inline-flex mx-auto${loadedAll ? ' is-finished' : ''}`}
                      data-page="2"
                      aria-disabled={loadedAll ? 'true' : undefined}
                      onClick={handleLoadMore}
                    >
                      <span className="btn-text text-18 font-500 text-uppercase">
                        {loadedAll ? 'All travel packages are loaded' : 'Load more travel packages'}
                      </span>
                      <span className="btn-svg">
                        <svg width="65" height="65" viewBox="0 0 66 68" fill="none" xmlns="http://www.w3.org/2000/svg">
                          <circle cx="33" cy="33.5" r="32.5" fill="#262262" />
                          <mask id="mask0_1242_1088" style={{ maskType: 'alpha' }} maskUnits="userSpaceOnUse" x="0" y="1" width="65" height="65">
                            <circle cx="32.5" cy="33.5" r="32.5" fill="#EAE4DA" />
                          </mask>
                          <g mask="url(#mask0_1242_1088)">
                            <path
                              d="M17.128 47.7035C17.1353 47.4942 17.2268 47.2991 17.3796 47.1584L45.3603 20.2776L34.493 20.0597C34.2773 20.0585 34.0697 19.97 33.9196 19.8138C33.7696 19.6576 33.6894 19.4466 33.6969 19.2311C33.7151 18.7907 34.0846 18.4449 34.5251 18.4599L47.2015 18.7141C47.2893 18.7002 47.3799 18.702 47.4671 18.7194L48.1233 18.7326L48.1101 19.3918C48.1239 19.4796 48.1222 19.5671 48.1048 19.6543L47.8507 32.3308C47.848 32.6183 47.6927 32.884 47.4397 33.0258C47.1869 33.1646 46.8807 33.1584 46.6336 33.0097C46.3866 32.8578 46.242 32.5861 46.2509 32.2987L46.4687 21.4314L18.4881 48.3122C18.2521 48.545 17.9007 48.6068 17.6002 48.4726C17.2966 48.3383 17.1089 48.0345 17.128 47.7035Z"
                              fill="#EAE4DA"
                            />
                            <path
                              d="M-23.206 85.5922C-23.1987 85.3829 -23.1072 85.1878 -22.9544 85.0471L5.02633 58.1663L-5.84099 57.9484C-6.05665 57.9472 -6.2643 57.8586 -6.41434 57.7025C-6.56437 57.5463 -6.64454 57.3353 -6.63709 57.1197C-6.61889 56.6793 -6.24936 56.3335 -5.80892 56.3486L6.86754 56.6028C6.95534 56.5889 7.04595 56.5907 7.13312 56.6081L7.78929 56.6212L7.77607 57.2805C7.78994 57.3683 7.78819 57.4558 7.77081 57.543L7.51667 70.2194C7.51403 70.507 7.35867 70.7727 7.10576 70.9145C6.85291 71.0532 6.5467 71.0471 6.29961 70.8983C6.05259 70.7465 5.908 70.4748 5.91688 70.1874L6.13475 59.32L-21.8459 86.2009C-22.0819 86.4337 -22.4332 86.4954 -22.7338 86.3612C-23.0374 86.227 -23.2251 85.9231 -23.206 85.5922Z"
                              fill="#EAE4DA"
                            />
                          </g>
                        </svg>
                      </span>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter backgroundImage="/assets/images/travel-packages/footer-bg.png" />
    </PageShell>
  );
}
