import type { Metadata } from 'next';
import PageShell from '@/components/PageShell';
import SiteHeader from '@/components/SiteHeader';
import GlobalPresenceMap from '@/components/GlobalPresenceMap';
import SiteFooter from '@/components/SiteFooter';

export const metadata: Metadata = {
  title: 'Home - Joyland Travel & Tours',
  description:
    'Joyland Travel & Tours (DTS Licence No. 6185) - Trusted, Premium & Affordable Travel Solutions from Karachi, Pakistan.',
};

function renderReadMoreArrow(maskId: string) {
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

export default function HomePage() {
  return (
    <PageShell
      wrapperId="home"
      bodyClass="home wp-singular page-template page-template-template-home page-template-template-home-php page page-id-8 wp-custom-logo wp-theme-columbus-travel"
      isHome
    >
      <SiteHeader />

      {/* Hero Section */}
      <section id="home-hero" className="mob-vh-100 pad-20 z-index-1 overflow-hidden bg-white">
        <div className="position-relative h-100">
          <div className="hero-svg-wrapper position-absolute top-50 start-0 pad-inline-40 translate-middle-y z-index-2">
            <img
              src="/assets/images/na-bg.png"
              alt="Joyland Travels & Tours"
              width={420}
              height={420}
              style={{
                width: 'clamp(210px, 26vw, 420px)',
                height: 'auto',
                display: 'block',
                objectFit: 'contain',
                filter: 'drop-shadow(0 8px 28px rgba(255, 255, 255, 0.5))',
              }}
            />
          </div>

          <div className="clouds-animation position-relative h-100">
            <div className="fit-img mob-vh-100 sky-wrapper">
              <picture>
                <source srcSet="/assets/images/hero-bg.webp" type="image/webp" />
                <img className="sky" src="/assets/images/hero-bg.jpg" alt="" fetchPriority="high" />
              </picture>
            </div>
            <picture>
              <source srcSet="/assets/images/cloud1.webp" type="image/webp" />
              <img className="cloud cloud1" src="/assets/images/cloud1.png" alt="" />
            </picture>
            <picture>
              <source srcSet="/assets/images/cloud2.webp" type="image/webp" />
              <img className="cloud cloud2" src="/assets/images/cloud2.png" alt="" />
            </picture>
            <picture>
              <source srcSet="/assets/images/cloud3.webp" type="image/webp" />
              <img className="cloud cloud3" src="/assets/images/cloud3.png" alt="" />
            </picture>
          </div>

          <div className="hero-content pad-inline-20 position-absolute font-500 c-white">
            <h1 className="text-48 line-height1 c-light-blue">Trusted, Premium, and Affordable Travel Solutions</h1>
            <p className="text-24 c-light-blue">
              Expertly navigating maritime, business, and leisure travel with precision, value, and care.
            </p>
          </div>

          <div id="cloud-intro-text" className="position-absolute scroll-down text-center">
            <span className="text-16 c-white font-300 d-block">
              Ready for your next adventure? Scroll down to start your next journey.
            </span>
          </div>
        </div>
      </section>

      {/* About Us Section */}
      <section id="about-us" className="pad-inline-20 pad-block-80 z-index-1 mob-vh-100 bg-white">
        <div className="inner position-relative h-100">
          <div className="content position-absolute z-index--1">
            <h2 className="c-light-blue text-26 font-600 mb-lg-5 mb-2 text-center">About Joyland Travel &amp; Tours</h2>
            <div className="desc text-60 font-500 text-end line-height1">
              <p>
                Joyland Travel &amp; Tours offers fast, flexible solutions for marine, corporate{' '}
                <strong>and leisure travel customised to your itinerary.</strong>
              </p>
            </div>
          </div>
          <div className="row h-100 align-items-center g-0">
            <div className="col-lg-5 col-12 overflow-hidden">
              <div className="justify-content-end d-flex">
                <div className="fit-img collage-small">
                  <picture>
                    <source srcSet="/assets/images/Rectangle-7-1.jpg.webp" type="image/webp" />
                    <img width={640} height={160} src="/assets/images/Rectangle-7-1.jpg" alt="" decoding="async" />
                  </picture>
                </div>
              </div>
              <div className="fit-img collage-medium">
                <picture>
                  <source srcSet="/assets/images/Rectangle-9.png.webp" type="image/webp" />
                  <img width={582} height={304} src="/assets/images/Rectangle-9.png" alt="" decoding="async" />
                </picture>
              </div>
              <div className="d-flex justify-content-end">
                <p className="text-24 font-600 c-dark-blue slogan text-end">
                  Effortless Business Travel, Just a Click Away
                </p>
              </div>
            </div>
            <div className="col-lg-7 d-none d-lg-flex justify-content-end">
              <div className="fit-img collage-big">
                <picture>
                  <source srcSet="/assets/images/Rectangle-8-1.jpg.webp" type="image/webp" />
                  <img width={1039} height={830} src="/assets/images/Rectangle-8-1.jpg" alt="" decoding="async" />
                </picture>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Counters Section */}
      <section id="counters" className="z-index-1 bg-cover bg-white c-white">
        <div className="position-relative mob-vh-100 d-flex flex-column justify-content-center justify-content-sm-end">
          <div
            className="bg-blur mob-vh-100 bg-cover position-absolute top-0 start-0 w-100"
            style={{ backgroundImage: "url('/assets/images/Rectangle-32-1-2048x1152.jpg')" }}
          />
          <h2 className="c-white text-24 font-600 pad-block-50 pad-inline-40 z-index-1">
            A wealth of experience and expertise
          </h2>
          <div className="counters-wrapper">
            <div className="counter-item position-relative t-border border-white pad-inline-40 position-left">
              <div className="inner max-content pad-block-80">
                <div className="d-flex align-items-end flex-wrap">
                  <div className="text-140 font-500 line-height1">+</div>
                  <div className="text-140 font-500 line-height1 counter-number" data-target="430">
                    430
                  </div>
                  <div className="desc text-18 font-400 ms-4">Contracted Vessels</div>
                </div>
              </div>
            </div>
            <div className="counter-item position-relative t-border border-white pad-inline-40 position-middle">
              <div className="inner max-content pad-block-80">
                <div className="d-flex align-items-end flex-wrap">
                  <div className="text-140 font-500 line-height1">+</div>
                  <div className="text-140 font-500 line-height1 counter-number" data-target="60000">
                    60000
                  </div>
                  <div className="desc text-18 font-400 ms-4">Issued Tickets Annually</div>
                </div>
              </div>
            </div>
            <div className="counter-item position-relative t-border border-white pad-inline-40 position-right">
              <div className="inner max-content pad-block-80">
                <div className="d-flex align-items-end flex-wrap">
                  <div className="text-140 font-500 line-height1">€</div>
                  <div className="text-140 font-500 line-height1 counter-number" data-target="50">
                    50
                  </div>
                  <div className="text-140 font-500 line-height1">million</div>
                  <div className="desc text-18 font-400 ms-4">Annual Turnover</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Showcase Section */}
      <section id="services" className="z-index-3">
        <div className="bg-white overflow-hidden mob-vh-100">
          <div className="services-wrapper overflow-hidden h-100 z-index-2 position-relative">
            <div
              data-service-index="0"
              data-link="https://columbus-travel.com/service/executive-travel/"
              className="service-item position-absolute mob-vh-100 w-100 z-index-2 overflow-hidden first-service active"
            >
              <div className="fit-img service-item-img-wrapper">
                <picture>
                  <source srcSet="/assets/images/service-executive.jpg.webp" type="image/webp" />
                  <img
                    width={2048}
                    height={1366}
                    src="/assets/images/service-executive.jpg"
                    className="h-100 w-100 wp-post-image"
                    alt=""
                    decoding="async"
                  />
                </picture>
              </div>
              <div id="columbus-marquee2" className="overflow-hidden position-absolute start-0 translate-middle-y w-100 z-index-3">
                <div className="marquee-line text-120 c-dark-blue font-500 marquee-line2">
                  <h2 className="text-120">Joyland Services&nbsp;&nbsp;</h2>
                </div>
              </div>
              <div className="service-desc text-18 font-500 c-white z-index-10 position-absolute">
                <div className="plus-button main-plus-button border-radius-50 d-flex justify-content-center align-items-center bg-dark-blue">
                  <a
                    href="https://columbus-travel.com/service/executive-travel/"
                    className="plus-button-link d-flex align-items-center justify-content-center w-100 h-100"
                    title="Learn more about Executive Travel"
                  >
                    <span className="d-none">Learn more about Executive Travel</span>
                    <svg width="50" height="50" viewBox="0 0 50 50" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path
                        fillRule="evenodd"
                        clipRule="evenodd"
                        d="M22.9165 4.16663V22.9166H4.1665V27.0833H22.9165V45.8333H27.0832V27.0833H45.8332V22.9166H27.0832V4.16663H22.9165Z"
                        fill="#FEF8ED"
                      />
                    </svg>
                  </a>
                </div>
                Joyland Travel &amp; Tours delivers seamless executive travel solutions designed to make every journey effortless. From premium flights and accommodation to end‑to‑end coordination, smart technology, and 24/7 support, we handle the details so your executives can focus on what matters most.
              </div>
            </div>

            <div
              data-service-index="1"
              data-link="https://columbus-travel.com/service/flights/"
              className="service-item position-absolute mob-vh-100 w-100 z-index-2 overflow-hidden"
            >
              <div className="fit-img service-item-img-wrapper">
                <picture>
                  <source srcSet="/assets/images/service-flights.jpg.webp" type="image/webp" />
                  <img
                    width={2048}
                    height={1127}
                    src="/assets/images/service-flights.jpg"
                    className="h-100 w-100 wp-post-image"
                    alt=""
                    decoding="async"
                  />
                </picture>
              </div>
              <div className="service-desc text-18 font-500 c-white z-index-10 position-absolute">
                <div className="plus-button main-plus-button border-radius-50 d-flex justify-content-center align-items-center bg-dark-blue">
                  <a
                    href="https://columbus-travel.com/service/flights/"
                    className="plus-button-link d-flex align-items-center justify-content-center w-100 h-100"
                    title="Learn more about Flights"
                  >
                    <span className="d-none">Learn more about Flights</span>
                    <svg width="50" height="50" viewBox="0 0 50 50" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path
                        fillRule="evenodd"
                        clipRule="evenodd"
                        d="M22.9165 4.16663V22.9166H4.1665V27.0833H22.9165V45.8333H27.0832V27.0833H45.8332V22.9166H27.0832V4.16663H22.9165Z"
                        fill="#FEF8ED"
                      />
                    </svg>
                  </a>
                </div>
                Flexible flights, great deals, and 24/7 support, expert help for stress-free travel, anytime, anywhere.
              </div>
            </div>

            <div
              data-service-index="2"
              data-link="https://columbus-travel.com/service/hotels/"
              className="service-item position-absolute mob-vh-100 w-100 z-index-2 overflow-hidden"
            >
              <div className="fit-img service-item-img-wrapper">
                <picture>
                  <source srcSet="/assets/images/service-hotels.jpg.webp" type="image/webp" />
                  <img
                    width={2048}
                    height={1127}
                    src="/assets/images/service-hotels.jpg"
                    className="h-100 w-100 wp-post-image"
                    alt=""
                    decoding="async"
                  />
                </picture>
              </div>
              <div className="service-desc text-18 font-500 c-white z-index-10 position-absolute">
                <div className="plus-button main-plus-button border-radius-50 d-flex justify-content-center align-items-center bg-dark-blue">
                  <a
                    href="https://columbus-travel.com/service/hotels/"
                    className="plus-button-link d-flex align-items-center justify-content-center w-100 h-100"
                    title="Learn more about Hotels"
                  >
                    <span className="d-none">Learn more about Hotels</span>
                    <svg width="50" height="50" viewBox="0 0 50 50" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path
                        fillRule="evenodd"
                        clipRule="evenodd"
                        d="M22.9165 4.16663V22.9166H4.1665V27.0833H22.9165V45.8333H27.0832V27.0833H45.8332V22.9166H27.0832V4.16663H22.9165Z"
                        fill="#FEF8ED"
                      />
                    </svg>
                  </a>
                </div>
                Business or leisure, we offer travel and stays that blend comfort, convenience, and seamless service.
              </div>
            </div>

            <div
              data-service-index="3"
              data-link="https://columbus-travel.com/service/logistics/"
              className="service-item position-absolute mob-vh-100 w-100 z-index-2 overflow-hidden"
            >
              <div className="fit-img service-item-img-wrapper">
                <picture>
                  <source srcSet="/assets/images/service-logistics.jpg.webp" type="image/webp" />
                  <img
                    width={2048}
                    height={1127}
                    src="/assets/images/service-logistics.jpg"
                    className="h-100 w-100 wp-post-image"
                    alt=""
                    decoding="async"
                  />
                </picture>
              </div>
              <div className="service-desc text-18 font-500 c-white z-index-10 position-absolute">
                <div className="plus-button main-plus-button border-radius-50 d-flex justify-content-center align-items-center bg-dark-blue">
                  <a
                    href="https://columbus-travel.com/service/logistics/"
                    className="plus-button-link d-flex align-items-center justify-content-center w-100 h-100"
                    title="Learn more about Logistics"
                  >
                    <span className="d-none">Learn more about Logistics</span>
                    <svg width="50" height="50" viewBox="0 0 50 50" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path
                        fillRule="evenodd"
                        clipRule="evenodd"
                        d="M22.9165 4.16663V22.9166H4.1665V27.0833H22.9165V45.8333H27.0832V27.0833H45.8332V22.9166H27.0832V4.16663H22.9165Z"
                        fill="#FEF8ED"
                      />
                    </svg>
                  </a>
                </div>
                We provide travel and accommodations that combine comfort, convenience, and smooth service for both business and leisure travelers.
              </div>
            </div>
          </div>

          <div className="titles-wrapper">
            <div className="titles-wrapper-inner">
              <h3 data-index="0" className="service-title text-100 font-500 c-white pad-inline-40">Executive Travel</h3>
              <h3 data-index="1" className="service-title text-100 font-500 c-white pad-inline-40">Flights</h3>
              <h3 data-index="2" className="service-title text-100 font-500 c-white pad-inline-40">Hotels</h3>
              <h3 data-index="3" className="service-title text-100 font-500 c-white pad-inline-40">Logistics</h3>
            </div>
          </div>

          <div className="scroll-txt position-absolute z-index-10 c-white top-50 text-100 font-500 translate-middle-y">(Scroll)</div>
          <div className="service-progress-bar">
            <div className="position-relative inner">
              <span className="bar" />
              <span className="progress" />
            </div>
          </div>
        </div>
      </section>

      {/* Global Presence Section */}
      <section id="global-presence" className="pad-20 z-index-1 pad-block-220 overflow-hidden bg-dark-blue">
        <div className="inner text-center mx-auto">
          <h2 className="c-ciel text-24 font-600 mb-3">Global Presence</h2>
          <div className="c-white text-80 font-500 line-height1-2 split-text">
            <p>
              Joyland Travel &amp; Tours (<strong>DTS Licence No. 6185</strong>) is based in{' '}
              <strong>Bahadurabad, Karachi, Pakistan</strong>, delivering{' '}
              <strong>worldwide air ticketing, corporate &amp; leisure travel services.</strong>
            </p>
          </div>
        </div>
      </section>

      <GlobalPresenceMap />

      <SiteFooter backgroundImage="/assets/images/footer-bg.png">
        <div className="news-has-overlay">
          <div id="latest-news" className="position-relative z-index-1">
            <div className="pt-4">
              <div className="container-fluid p-0">
                <div className="news-section-title row g-0 pad-inline-40 pad-block-60 position-relative z-index-1 reveal">
                  <div className="col-12 col-lg-7 g-0">
                    <h2 className="text-24 font-600 c-dark-blue mb-4">News &amp; Travel Insights</h2>
                    <p className="desc text-24 font-500 c-white mb-0">
                      From destination alerts to industry trends, stay updated with us on the latest travel news, updates and insights.
                    </p>
                  </div>
                  <div className="col-12 col-lg-5 g-0 mt-3 mt-lg-0">
                    <a href="https://columbus-travel.com/news-travel-insights/" className="d-flex button-wrapper style2" target="_self">
                      <span className="button line-height1 d-flex align-items-center justify-content-center position-relative text-18 c-dark-blue font-500">
                        EXPLORE MORE
                      </span>
                      <span className="arrow-wrapper position-relative">
                        <span className="border-radius-50 arrow position-absolute overflow-hidden">
                          <svg width="32" height="31" viewBox="0 0 32 31" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path
                              d="M0.128623 29.7035C0.135944 29.4942 0.227379 29.2991 0.380241 29.1584L28.3609 2.2776L17.4936 2.05973C17.2779 2.05853 17.0703 1.96997 16.9203 1.8138C16.7702 1.65762 16.6901 1.44659 16.6975 1.23105C16.7157 0.790673 17.0852 0.444861 17.5257 0.459942L30.2021 0.714079C30.2899 0.70021 30.3805 0.702027 30.4677 0.719403L31.1239 0.732558L31.1107 1.39185C31.1245 1.47965 31.1228 1.56714 31.1054 1.65431L30.8513 14.3308C30.8486 14.6183 30.6933 14.884 30.4404 15.0258C30.1875 15.1646 29.8813 15.1584 29.6342 15.0097C29.3872 14.8578 29.2426 14.5861 29.2515 14.2987L29.4693 3.43138L1.48866 30.3122C1.25268 30.545 0.901353 30.6068 0.600836 30.4726C0.297195 30.3383 0.109484 30.0345 0.128623 29.7035Z"
                              fill="#262262"
                            />
                          </svg>
                        </span>
                      </span>
                    </a>
                  </div>
                </div>

                <div className="news-items-wrapper c-white">
                  <hr className="b-border border-white opacity-100 m-0 z-index--1 position-relative reveal" />
                  <div className="news-item row g-0 pad-block-60 pad-inline-40 reveal">
                    <div className="col-12 col-lg-7">
                      <div className="row">
                        <div className="col-lg-6 col-12">
                          <h3 className="postTitle font-500 text-30 c-white mb-lg-100 mb-2">
                            <a className="c-white" href="https://columbus-travel.com/travel-insights/kmeaters-cycling-team/">
                              KMeaters Cycling Team
                            </a>
                          </h3>
                        </div>
                        <div className="col-lg-6 col-12">
                          <div className="text-18 font-500">
                            <div className="mb-2">
                              Category:{' '}
                              <a className="c-white" href="https://columbus-travel.com/category/travel-insights/">
                                Travel Insights
                              </a>
                            </div>
                            <div>Date: 14/07/2025</div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="col-12 col-lg-5">
                      <div className="postDesc text-30 font-500">
                        The KMeaters cycling team just returned from a smooth and memorable tour in Arcalis, thanks to Joyland Travel &amp; Tours’ expert planning.
                      </div>
                    </div>
                    <a
                      href="https://columbus-travel.com/travel-insights/kmeaters-cycling-team/"
                      className="d-flex button-wrapper shadow max-content pushUp"
                      target="_self"
                    >
                      <span className="button line-height1 d-flex align-items-center justify-content-center position-relative text-18 c-dark-blue font-500">
                        READ MORE
                      </span>
                      {renderReadMoreArrow('mask0_589_860_news1')}
                    </a>
                  </div>

                  <hr className="b-border border-white opacity-100 m-0 z-index--1 position-relative reveal" />
                  <div className="news-item row g-0 pad-block-60 pad-inline-40 reveal">
                    <div className="col-12 col-lg-7">
                      <div className="row">
                        <div className="col-lg-6 col-12">
                          <h3 className="postTitle font-500 text-30 c-white mb-lg-100 mb-2">
                            <a className="c-white" href="https://columbus-travel.com/news/columbus-travel-turns-1/">
                              Joyland Travel &amp; Tours Highlights
                            </a>
                          </h3>
                        </div>
                        <div className="col-lg-6 col-12">
                          <div className="text-18 font-500">
                            <div className="mb-2">
                              Category:{' '}
                              <a className="c-white" href="https://columbus-travel.com/category/news/">
                                News
                              </a>
                            </div>
                            <div>Date: 18/07/2025</div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="col-12 col-lg-5">
                      <div className="postDesc text-30 font-500">
                        Joyland Travel &amp; Tours celebrates delivering licensed, dependable airline ticketing, tours, and dedicated travel support from Karachi worldwide.
                      </div>
                    </div>
                    <a
                      href="https://columbus-travel.com/news/columbus-travel-turns-1/"
                      className="d-flex button-wrapper shadow max-content pushUp"
                      target="_self"
                    >
                      <span className="button line-height1 d-flex align-items-center justify-content-center position-relative text-18 c-dark-blue font-500">
                        READ MORE
                      </span>
                      {renderReadMoreArrow('mask0_589_860_news2')}
                    </a>
                  </div>
                  <hr className="b-border border-white opacity-100 m-0 z-index--1 position-relative" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </SiteFooter>
    </PageShell>
  );
}
