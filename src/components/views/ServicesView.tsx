'use client';

import React, { useState } from 'react';
import PageShell from '@/components/PageShell';
import SiteHeader from '@/components/SiteHeader';
import SiteFooter from '@/components/SiteFooter';
import { initVerticalSwiper, waitForGlobals } from '@/lib/animations';

const ACCORDION_ITEMS = [
  {
    title: 'EXECUTIVE TRAVEL',
    desc: 'Executive travel should feel effortless. That’s why our core services are designed to take the stress out of every trip. At Columbus Travel, we handle the details — from premium flight and hotel arrangements to smooth, end‑to‑end travel coordination — so your executives can stay focused on what matters most.',
    img: '/assets/images/services/acc-exec.jpg',
    webp: '/assets/images/services/acc-exec.jpg.webp',
    href: 'https://columbus-travel.com/service/executive-travel/',
  },
  {
    title: 'FLIGHTS',
    desc: 'Enjoy flexible flight options for every journey, whether you’re booking a one-way, round-trip, or multi-city adventure. With unbeatable airfare deals across a vast network of airlines and destinations, we offer the best options that fit your schedule and budget. Our effortless booking process, combined with 24/7 support, ensures a smooth experience from start to finish.',
    img: '/assets/images/services/acc-flights.jpg',
    href: 'https://columbus-travel.com/service/flights/',
  },
  {
    title: 'HOTELS',
    desc: 'Discover a wide range of accommodations and travel options that cater to both business and leisure travellers. Whether you’re sailing across the seas for a corporate event, flying to a remote destination for business, or relaxing on a vacation getaway, we provide the perfect blend of comfort, functionality, and convenience.',
    img: '/assets/images/services/acc-hotels.jpg',
    href: 'https://columbus-travel.com/service/hotels/',
  },
  {
    title: 'LOGISTICS',
    desc: 'Experience seamless logistics solutions tailored for both business and personal needs. Whether you’re shipping products for your company or managing a personal move, our efficient services offer the perfect blend of reliability, speed, and affordability.',
    img: '/assets/images/services/acc-logistics.jpg',
    href: 'https://columbus-travel.com/service/logistics/',
  },
];

export default function ServicesView() {
  const [activeAccordion, setActiveAccordion] = useState(0);

  const handleReady = () => {
    let cleanupSwiper: (() => void) | undefined;
    const cancelWait = waitForGlobals(['Swiper'], () => {
      cleanupSwiper = initVerticalSwiper();
    });
    return () => {
      cancelWait();
      if (cleanupSwiper) cleanupSwiper();
    };
  };

  return (
    <PageShell
      bodyClass="wp-singular page-template page-template-template-services page-template-template-services-php page page-id-154 wp-custom-logo wp-theme-columbus-travel"
      onReady={handleReady}
    >
      <SiteHeader />

      {/* Inner Hero */}
      <section id="inner-hero" className="pad-30 pad-sm-20 mt-170 position-relative">
        <div className="inner d-flex h-100 align-items-center justify-content-center position-relative">
          <div className="fit-img inner-hero-square position-absolute start-0 reveal reveal-left">
            <picture>
              <source srcSet="/assets/images/services/hero-square.jpg.webp" type="image/webp" />
              <img width={230} height={230} src="/assets/images/services/hero-square.jpg" alt="" decoding="async" />
            </picture>
          </div>
          <div className="fit-img inner-hero-landscape position-absolute reveal reveal-top">
            <picture>
              <source srcSet="/assets/images/services/hero-landscape.png.webp" type="image/webp" />
              <img width={350} height={135} src="/assets/images/services/hero-landscape.png" alt="" decoding="async" />
            </picture>
          </div>
          <div className="fit-img inner-hero-portrait position-absolute end-0 reveal reveal-right">
            <picture>
              <source srcSet="/assets/images/services/hero-portrait.png.webp" type="image/webp" />
              <img width={233} height={487} src="/assets/images/services/hero-portrait.png" alt="" decoding="async" />
            </picture>
          </div>
          <div className="content text-center reveal reveal-bottom">
            <h2 className="text-26 font-600 c-light-blue mb-lg-5 mb-3">Services</h2>
            <div className="desc mt-50 text-60 font-500 c-dark-blue">
              <p>
                Joyland Travel &amp; Tours provides
                <br />
                <span style={{ color: '#27aae1' }}>customised, value-driven travel </span>
                <br />
                <span style={{ color: '#27aae1' }}>solutions</span> that cover
                <br />
                every detail from flights and hotels
                <br />
                to logistics and expert support.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* More About Us Section */}
      <section id="services-about-us" className="pad-inline-40 position-relative">
        <div className="container-fluid">
          <div className="row">
            <div className="col-12">
              <div className="services-about-us-title text-center font-600 text-26 c-ciel pad-block-20 reveal reveal-bottom">
                More about us
              </div>
            </div>
          </div>
          <div className="row">
            <div className="col-12 col-lg-4">
              <div className="about-item-1 reveal reveal-left pad-block-30 pad-inline-100">
                <div className="fit-img overflow-hidden about-item-image">
                  <picture>
                    <source srcSet="/assets/images/services/about-1.jpg.webp" type="image/webp" />
                    <img width={286} height={359} src="/assets/images/services/about-1.jpg" alt="" decoding="async" />
                  </picture>
                </div>
                <div className="about-item-desc pad-block-60 font-400 text-25 c-dark-blue line-height1-2">
                  <p>
                    From group travel to hotel accommodations and ground transportation,{' '}
                    <span style={{ color: '#27aae1' }}>we manage it all </span>
                    <span style={{ color: '#27aae1' }}>with precision</span>. Traveller profiles ensure we remember your preferences and loyalty memberships,{' '}
                    <span style={{ color: '#27aae1' }}>delivering a </span>
                    <span style={{ color: '#27aae1' }}>smooth, personalised journey </span>
                    <span style={{ color: '#27aae1' }}>every time.</span>
                  </p>
                </div>
              </div>
            </div>

            <div className="col-12 col-lg-4">
              <div className="about-item-2 reveal reveal-bottom">
                <div className="fit-img overflow-hidden about-item-image">
                  <picture>
                    <source srcSet="/assets/images/services/about-2.jpg.webp" type="image/webp" />
                    <img width={436} height={550} src="/assets/images/services/about-2.jpg" alt="" decoding="async" />
                  </picture>
                </div>
              </div>
            </div>

            <div className="col-12 col-lg-4">
              <div className="about-item-3 reveal reveal-right pad-block-30 pad-inline-100">
                <div className="fit-img overflow-hidden about-item-image">
                  <picture>
                    <source srcSet="/assets/images/services/about-3.jpg.webp" type="image/webp" />
                    <img width={286} height={359} src="/assets/images/services/about-3.jpg" alt="" decoding="async" />
                  </picture>
                </div>
                <div className="about-item-desc pad-block-60 font-400 text-25 c-dark-blue line-height1-2">
                  <p>
                    We offer a range of fare options to help you evaluate routes and pricing,{' '}
                    <span style={{ color: '#27aae1' }}>while securing exclusive </span>
                    <span style={{ color: '#27aae1' }}>deals, premium upgrades, early&nbsp; </span>
                    <span style={{ color: '#27aae1' }}>check-ins, and comprehensive </span>
                    <span style={{ color: '#27aae1' }}>travel insurance.</span> Our 24/7 emergency service provides reliable support for last-minute changes, unexpected stops, or re-bookings, so{' '}
                    <span style={{ color: '#27aae1' }}>you’re never on&nbsp; </span>
                    <span style={{ color: '#27aae1' }}>your own</span>.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Value Added Services Vertical Swiper */}
      <section id="our-service-values" className="">
        <div className="row">
          <div className="col-12">
            <h2 className="text-55 c-dark-blue font-600 pad-inline-60 pb-40 reveal reveal-bottom mb-4 mb-lg-5">
              Our Value Added Services Include:
            </h2>
            <div className="vertical-swiper-buttons position-relative d-flex align-items-center justify-content-end pe-4 pe-lg-5 mb-3 mb-lg-4 reveal reveal-right">
              <div className="swiper-button-next" tabIndex={0} role="button" aria-label="Next slide">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 77 77" fill="none">
                  <mask id="mask0_1193_609" maskUnits="userSpaceOnUse" x="11" y="11" width="55" height="55">
                    <circle cx="38.1748" cy="38.1748" r="27" transform="rotate(133.755 38.1748 38.1748)" fill="#EAE4DA" />
                  </mask>
                  <g mask="url(#mask0_1193_609)">
                    <path
                      d="M39.0559 21.0415C39.1755 21.1643 39.239 21.3287 39.2357 21.4987L39.2892 53.2447L45.5671 46.9456C45.6898 46.8189 45.8597 46.7462 46.0368 46.7459C46.214 46.7456 46.3841 46.8177 46.5073 46.944C46.7572 47.204 46.7525 47.618 46.4944 47.8698L39.1714 55.2175C39.1299 55.2772 39.0776 55.3297 39.018 55.3714L38.6389 55.7518L38.2568 55.3709C38.1971 55.3294 38.1463 55.2789 38.1047 55.2193L30.757 47.8963C30.5885 47.7321 30.5194 47.4899 30.5787 47.2602C30.6398 47.0323 30.8167 46.8548 31.0444 46.7929C31.2739 46.7329 31.5163 46.8012 31.6811 46.969L37.9802 53.2469L37.9267 21.5009C37.9226 21.2297 38.0849 20.9871 38.3343 20.8854C38.5854 20.782 38.8712 20.8429 39.0559 21.0415Z"
                      fill="#262262"
                    />
                  </g>
                </svg>
              </div>
              <div className="swiper-button-prev" tabIndex={0} role="button" aria-label="Previous slide">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 77 77" fill="none">
                  <mask id="mask0_1192_849" maskUnits="userSpaceOnUse" x="11" y="11" width="55" height="55">
                    <circle cx="27" cy="27" r="27" transform="matrix(-0.691575 -0.722305 -0.722305 0.691575 76.3495 39.0045)" fill="#EAE4DA" />
                  </mask>
                  <g mask="url(#mask0_1192_849)">
                    <path
                      d="M39.0559 55.308C39.1755 55.1852 39.239 55.0208 39.2357 54.8508L39.2892 23.1048L45.5671 29.4039C45.6898 29.5307 45.8597 29.6033 46.0368 29.6036C46.214 29.6039 46.3841 29.5318 46.5073 29.4055C46.7572 29.1455 46.7525 28.7315 46.4944 28.4797L39.1714 21.132C39.1299 21.0723 39.0776 21.0198 39.018 20.9781L38.6389 20.5977L38.2568 20.9786C38.1971 21.0201 38.1463 21.0706 38.1047 21.1302L30.757 28.4532C30.5885 28.6174 30.5194 28.8596 30.5787 29.0893C30.6398 29.3172 30.8167 29.4947 31.0444 29.5566C31.2739 29.6166 31.5163 29.5483 31.6811 29.3805L37.9802 23.1026L37.9267 54.8486C37.9226 55.1198 38.0849 55.3624 38.3343 55.4641C38.5854 55.5675 38.8712 55.5066 39.0559 55.308Z"
                      fill="#262262"
                    />
                  </g>
                </svg>
              </div>
            </div>
          </div>
        </div>

        <div className="row px-0">
          <div className="col-12">
            <div className="swiper our-service-values-swiper reveal reveal-right" data-slides="5">
              <div className="swiper-wrapper">
                <div className="swiper-slide">
                  <div className="our-service-value d-flex position-relative justify-content-start">
                    <span className="d-inline-flex align-items-start justify-content-center px-3 py-5 c-baby-blue font-600">01</span>
                    <div className="d-inline-flex position-relative flex-wrap p-4 p-lg-5 service-content odd">
                      <h3 className="service-title text-55 font-500 c-dark-blue w-100 mb-3 mb-lg-4">Personalised Travel Planning</h3>
                      <div className="service-desc c-dark-blue text-24 w-100">
                        <p>
                          Custom itineraries <span style={{ color: '#27aae1' }}>tailored to a traveller’s preferences and budget.</span>
                        </p>
                      </div>
                      <div className="fit-img service-item-img mb-4 pb-2 position-absolute transition">
                        <picture>
                          <source srcSet="/assets/images/services/value-1.jpg.webp" type="image/webp" />
                          <img width={262} height={349} src="/assets/images/services/value-1.jpg" alt="" decoding="async" />
                        </picture>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="swiper-slide">
                  <div className="our-service-value d-flex position-relative justify-content-start">
                    <span className="d-inline-flex align-items-start justify-content-center px-3 py-5 c-baby-blue font-600">02</span>
                    <div className="d-inline-flex position-relative flex-wrap p-4 p-lg-5 service-content even">
                      <h3 className="service-title text-55 font-500 c-dark-blue w-100 mb-3 mb-lg-4">
                        Transfers and Transportation Services
                      </h3>
                      <div className="service-desc c-dark-blue text-24 w-100">
                        <p>
                          Arranging <span style={{ color: '#27aae1' }}>airport transfers, chauffeur services, car rentals, and local transportation.</span>
                          <br />
                          Offering shuttle services or transport within destinations.
                        </p>
                      </div>
                      <div className="fit-img service-item-img mb-4 pb-2 position-absolute transition">
                        <picture>
                          <source srcSet="/assets/images/services/value-2.png.webp" type="image/webp" />
                          <img width={262} height={349} src="/assets/images/services/value-2.png" alt="" decoding="async" />
                        </picture>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="swiper-slide">
                  <div className="our-service-value d-flex position-relative justify-content-start">
                    <span className="d-inline-flex align-items-start justify-content-center px-3 py-5 c-baby-blue font-600">03</span>
                    <div className="d-inline-flex position-relative flex-wrap p-4 p-lg-5 service-content odd">
                      <h3 className="service-title text-55 font-500 c-dark-blue w-100 mb-3 mb-lg-4">Exclusive Access and Deals</h3>
                      <div className="service-desc c-dark-blue text-24 w-100">
                        <p>
                          <span style={{ color: '#27aae1' }}>Special discounts, promotions, and packages</span> available only to agency clients.
                          <br />
                          Exclusive <span style={{ color: '#27aae1' }}>upgrades</span> (e.g., premium cabins, early check-in).
                        </p>
                      </div>
                      <div className="fit-img service-item-img mb-4 pb-2 position-absolute transition">
                        <picture>
                          <source srcSet="/assets/images/services/value-3.png.webp" type="image/webp" />
                          <img width={262} height={349} src="/assets/images/services/value-3.png" alt="" decoding="async" />
                        </picture>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="swiper-slide">
                  <div className="our-service-value d-flex position-relative justify-content-start">
                    <span className="d-inline-flex align-items-start justify-content-center px-3 py-5 c-baby-blue font-600">04</span>
                    <div className="d-inline-flex position-relative flex-wrap p-4 p-lg-5 service-content even">
                      <h3 className="service-title text-55 font-500 c-dark-blue w-100 mb-3 mb-lg-4">Travel Insurance</h3>
                      <div className="service-desc c-dark-blue text-24 w-100">
                        <p>
                          Offering comprehensive travel insurance options covering{' '}
                          <span style={{ color: '#27aae1' }}>trip cancellations, medical&nbsp;emergencies, lost luggage, etc.</span>
                        </p>
                      </div>
                      <div className="fit-img service-item-img mb-4 pb-2 position-absolute transition">
                        <picture>
                          <source srcSet="/assets/images/services/value-4.png.webp" type="image/webp" />
                          <img width={262} height={349} src="/assets/images/services/value-4.png" alt="" decoding="async" />
                        </picture>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="swiper-slide">
                  <div className="our-service-value d-flex position-relative justify-content-start">
                    <span className="d-inline-flex align-items-start justify-content-center px-3 py-5 c-baby-blue font-600">05</span>
                    <div className="d-inline-flex position-relative flex-wrap p-4 p-lg-5 service-content odd">
                      <h3 className="service-title text-55 font-500 c-dark-blue w-100 mb-3 mb-lg-4">Group Travel Arrangements</h3>
                      <div className="service-desc c-dark-blue text-24 w-100">
                        <p>
                          Organising <span style={{ color: '#27aae1' }}>trips for large groups</span>, as well as negotiating{' '}
                          <span style={{ color: '#27aae1' }}>special rates for group bookings</span> and ensuring{' '}
                          <span style={{ color: '#27aae1' }}>smooth coordination of logistics.</span>
                        </p>
                      </div>
                      <div className="fit-img service-item-img mb-4 pb-2 position-absolute transition">
                        <picture>
                          <source srcSet="/assets/images/services/value-5.png.webp" type="image/webp" />
                          <img width={262} height={349} src="/assets/images/services/value-5.png" alt="" decoding="async" />
                        </picture>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="swiper-slide">
                  <div className="our-service-value d-flex position-relative justify-content-start">
                    <span className="d-inline-flex align-items-start justify-content-center px-3 py-5 c-baby-blue font-600">06</span>
                    <div className="d-inline-flex position-relative flex-wrap p-4 p-lg-5 service-content even">
                      <h3 className="service-title text-55 font-500 c-dark-blue w-100 mb-3 mb-lg-4">Expert Advice And Guidance</h3>
                      <div className="service-desc c-dark-blue text-24 w-100">
                        <p>
                          In-depth knowledge of destinations, local customs, and travel regulations.&nbsp; Assistance with navigating complex itineraries or multi-destination trips. Visa and passport guidance, including helping with applications.
                        </p>
                      </div>
                      <div className="fit-img service-item-img mb-4 pb-2 position-absolute transition">
                        <picture>
                          <source srcSet="/assets/images/services/value-6.jpg.webp" type="image/webp" />
                          <img width={262} height={349} src="/assets/images/services/value-6.jpg" alt="" decoding="async" />
                        </picture>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="swiper-slide">
                  <div className="our-service-value d-flex position-relative justify-content-start">
                    <span className="d-inline-flex align-items-start justify-content-center px-3 py-5 c-baby-blue font-600">07</span>
                    <div className="d-inline-flex position-relative flex-wrap p-4 p-lg-5 service-content odd">
                      <h3 className="service-title text-55 font-500 c-dark-blue w-100 mb-3 mb-lg-4">Loyalty And Rewards Programmes</h3>
                      <div className="service-desc c-dark-blue text-24 w-100">
                        <p>
                          Assisting clients in establishing memberships with airline loyalty programmes and ensuring that these memberships are consistently included in their bookings to accumulate points. Partnerships with airlines, hotel chains, or other service providers to offer exclusive benefits.
                        </p>
                      </div>
                      <div className="fit-img service-item-img mb-4 pb-2 position-absolute transition">
                        <picture>
                          <source srcSet="/assets/images/services/value-7.jpg.webp" type="image/webp" />
                          <img width={262} height={349} src="/assets/images/services/value-7.jpg" alt="" decoding="async" />
                        </picture>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* General Description SplitText */}
      <section id="general-desc-text" className="position-relative pad-block-170 pad-inline-40 z-index-1">
        <div className="container-fluid">
          <div className="row">
            <div className="col-12">
              <div className="general-desc c-dark-blue text-60 font-400 text-center d-flex flex-wrap align-items-center justify-content-center split-text">
                <p>
                  Whether it’s a tailored itinerary, visa assistance, or complex multi-stop travel planning, we take{' '}
                  <span style={{ color: '#27aae1' }}>full ownership of your travel arrangements</span>, delivering a seamless experience{' '}
                  <span style={{ color: '#27aae1' }}>from start to finish</span>.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Us Section */}
      <section id="whyus-section" className="position-relative pad-block-270 pad-inline-40 bg-dark-blue z-index-1">
        <div className="container-fluid">
          <div className="row">
            <div className="col-12">
              <h2 className="whyus-title c-ciel text-26 font-600 text-center mb-3 reveal reveal-bottom">Why Us?</h2>
            </div>
            <div className="col-12">
              <div className="whyus-desc c-white text-60 font-400 text-center d-flex flex-wrap align-items-center justify-content-center split-text">
                <p>
                  With us, you get <span style={{ color: '#27aae1' }}>more than just bookings</span> — you get
                  <br />
                  <span style={{ color: '#27aae1' }}>expert care, dependable service, and complete peace of mind</span>. With us, you’ll have a dedicated point of contact who offers{' '}
                  <span style={{ color: '#27aae1' }}>fast response times and personalised, one-stop</span> service.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Explore Accordion Section */}
      <section className="news news-has-overlay z-index-1">
        <div
          className="bg-cover"
          style={{ backgroundAttachment: 'fixed', backgroundImage: "url('/assets/images/services/explore-bg.png')" }}
        >
          <h2 className="service-title text-100 font-500 c-white pad-inline-60 pad-block-80 pb-0 mb-0">Explore</h2>
          <div className="services-accordion-wrapper position-relative pad-block-80 pad-inline-60 reveal reveal-bottom">
            {ACCORDION_ITEMS.map((item, idx) => (
              <div
                key={item.title}
                className={`service-accordion${activeAccordion === idx ? ' is-active' : ''}`}
                onClick={() => setActiveAccordion(idx)}
              >
                <div className="inner d-flex justify-content-between c-dark-blue position-relative">
                  <div className="left font-500">
                    <div className="text-55 mb-50">{item.title}</div>
                    <div className="text-22">{item.desc}</div>
                  </div>
                  <div className="right d-flex justify-content-between">
                    <div className="fit-img accordion-img overflow-hidden">
                      {item.webp ? (
                        <picture>
                          <source srcSet={item.webp} type="image/webp" />
                          <img width={244} height={252} src={item.img} alt="" decoding="async" />
                        </picture>
                      ) : (
                        <img width={244} height={252} src={item.img} alt="" decoding="async" />
                      )}
                    </div>
                    <a
                      className="service-link circle bg-dark-blue border-radius-50 d-flex align-items-center justify-content-center"
                      href={item.href}
                    >
                      <svg width="47" height="46" viewBox="0 0 47 46" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path
                          d="M0.00240592 44.2112C0.0134744 43.8948 0.151706 43.5999 0.382803 43.3871L42.6841 2.74861L26.2548 2.41923C25.9288 2.41742 25.6149 2.28354 25.388 2.04743C25.1612 1.81133 25.04 1.49228 25.0513 1.16643C25.0788 0.500668 25.6375 -0.022131 26.3033 0.000668855L45.4676 0.384873C45.6004 0.363906 45.7373 0.366653 45.8691 0.392923L46.8611 0.41281L46.8411 1.40952C46.8621 1.54226 46.8595 1.67453 46.8332 1.80632L46.449 20.9706C46.445 21.4053 46.2101 21.807 45.8278 22.0214C45.4455 22.2312 44.9826 22.2219 44.609 21.997C44.2356 21.7674 44.017 21.3566 44.0304 20.9221L44.3598 4.49289L2.05852 45.1314C1.70177 45.4834 1.17062 45.5767 0.7163 45.3739C0.257254 45.1709 -0.0265275 44.7115 0.00240592 44.2112Z"
                          fill="#EAE4DA"
                        />
                      </svg>
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <SiteFooter backgroundImage="/assets/images/services/footer-services-bg.png" />
    </PageShell>
  );
}
