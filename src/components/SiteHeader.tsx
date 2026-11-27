'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

interface SiteHeaderProps {
  showPlanYourTrip?: boolean;
}

export default function SiteHeader({ showPlanYourTrip = true }: SiteHeaderProps) {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [servicesSubOpen, setServicesSubOpen] = useState(false);
  const navRef = useRef<HTMLElement | null>(null);
  const subListRef = useRef<HTMLUListElement | null>(null);
  const subItemRef = useRef<HTMLLIElement | null>(null);

  // Close mega-menu and reset submenu cleanly whenever the route changes
  useEffect(() => {
    setMenuOpen(false);
    setServicesSubOpen(false);
    if (typeof window !== 'undefined' && window.lenis) {
      window.lenis.start();
    }
  }, [pathname]);

  // Toggle Lenis scroll lock cleanly when mega-menu opens/closes
  useEffect(() => {
    if (typeof window === 'undefined' || !window.lenis) return;
    if (menuOpen) {
      window.lenis.stop();
    } else {
      window.lenis.start();
    }
  }, [menuOpen]);

  // GSAP stagger reveal for Services sub-menu items
  useEffect(() => {
    const subList = subListRef.current;
    const gsap = typeof window !== 'undefined' ? window.gsap : null;
    if (!subList || !gsap) return;
    const items = subList.querySelectorAll('li');
    if (servicesSubOpen) {
      gsap.fromTo(
        items,
        { y: 10, opacity: 0 },
        { duration: 0.5, y: 0, opacity: 1, stagger: 0.08, overwrite: 'auto' }
      );
    } else {
      gsap.to(items, { duration: 0.3, y: 10, opacity: 0, stagger: 0.04, overwrite: 'auto' });
    }
  }, [servicesSubOpen]);

  // Close submenu when clicking outside the Services menu item
  useEffect(() => {
    const handleDocClick = (e: MouseEvent) => {
      if (servicesSubOpen && subItemRef.current && !subItemRef.current.contains(e.target as Node)) {
        setServicesSubOpen(false);
      }
    };
    document.addEventListener('click', handleDocClick);
    return () => document.removeEventListener('click', handleDocClick);
  }, [servicesSubOpen]);

  const handleToggleMenu = (e: React.MouseEvent) => {
    e.stopPropagation();
    setMenuOpen((prev) => !prev);
    setServicesSubOpen(false);
  };

  const renderAnimatedLinkContent = (label: string) => (
    <>
      <span className="text-default">{label}</span>
      <span className="text-hover">{label}</span>
    </>
  );

  const isHome = pathname === '/';
  const isAbout = pathname === '/about';
  const isServices = pathname === '/services';
  const isPackages = pathname === '/travel-packages';
  const isContact = pathname === '/contact-us';

  return (
    <header id="header" className="position-absolute w-100 z-index-10">
      <div id="mega-menu" className={`bg-white vh-100 w-100 position-fixed top-0 start-0 bg-white${menuOpen ? ' active' : ''}`}>
        <div className="position-relative h-100 align-items-center d-flex flex-wrap min-vh-100 fit-img vh-100">
          <picture>
            <source srcSet="/assets/images/Menu-1-scaled.jpg.webp" type="image/webp" />
            <img
              width={1440}
              height={900}
              src="/assets/images/Menu-1-scaled.jpg"
              className="position-absolute top-0 start-0 h-100 w-100 pad-20"
              alt=""
              decoding="async"
              fetchPriority="high"
            />
          </picture>

          <nav ref={navRef} id="header-navigation" className="position-relative d-md-inline-flex header-navigation w-100 mb-4" aria-label="Header Menu">
            <div className="menu-main-menu-container">
              <ul id="menu-main-menu" className="navigation header-navigation list-unstyled mb-0">
                <li
                  id="menu-item-160"
                  className={`menu-item menu-item-type-post_type menu-item-object-page level-1 menu-item-160${
                    isAbout ? ' current-menu-item page_item page-item-2 current_page_item' : ''
                  }`}
                >
                  <Link href="/about" aria-current={isAbout ? 'page' : undefined} onClick={() => setMenuOpen(false)}>
                    {renderAnimatedLinkContent('About')}
                  </Link>
                </li>

                <li
                  ref={subItemRef}
                  id="menu-item-159"
                  className={`menu-item menu-item-type-post_type menu-item-object-page menu-item-has-children level-1 menu-item-159${
                    isServices ? ' current-menu-item page_item page-item-154 current_page_item' : ''
                  }${servicesSubOpen ? ' is-open' : ''}`}
                >
                  <span
                    className={`position-relative menu-item-has-children-content-wrapper d-flex flex-wrap align-items-center justify-content-between${
                      servicesSubOpen ? ' active' : ''
                    }`}
                    onClick={(e) => {
                      e.stopPropagation();
                      setServicesSubOpen((prev) => !prev);
                    }}
                  />
                  <Link href="/services" aria-current={isServices ? 'page' : undefined} onClick={() => setMenuOpen(false)}>
                    {renderAnimatedLinkContent('Services')}
                  </Link>
                  <ul ref={subListRef} className="sub-menu">
                    <li id="menu-item-488" className="menu-item menu-item-type-post_type menu-item-object-service level-2 menu-item-488">
                      <a href={isHome ? '#services' : 'https://columbus-travel.com/service/flights/'} onClick={() => setMenuOpen(false)}>
                        {renderAnimatedLinkContent('Flights')}
                      </a>
                    </li>
                    <li id="menu-item-490" className="menu-item menu-item-type-post_type menu-item-object-service level-2 menu-item-490">
                      <a href={isHome ? '#services' : 'https://columbus-travel.com/service/hotels/'} onClick={() => setMenuOpen(false)}>
                        {renderAnimatedLinkContent('Hotels')}
                      </a>
                    </li>
                    <li id="menu-item-489" className="menu-item menu-item-type-post_type menu-item-object-service level-2 menu-item-489">
                      <a href={isHome ? '#services' : 'https://columbus-travel.com/service/logistics/'} onClick={() => setMenuOpen(false)}>
                        {renderAnimatedLinkContent('Logistics')}
                      </a>
                    </li>
                    <li id="menu-item-791" className="menu-item menu-item-type-custom menu-item-object-custom level-2 menu-item-791">
                      <a href={isHome ? '#services' : 'https://columbus-travel.com/service/executive-travel/'} onClick={() => setMenuOpen(false)}>
                        {renderAnimatedLinkContent('Executive Travel')}
                      </a>
                    </li>
                  </ul>
                </li>

                <li
                  id="menu-item-793"
                  className={`menu-item menu-item-type-post_type menu-item-object-page level-1 menu-item-793${
                    isPackages ? ' current-menu-item page_item page-item-678 current_page_item' : ''
                  }`}
                >
                  <Link href="/travel-packages" aria-current={isPackages ? 'page' : undefined} onClick={() => setMenuOpen(false)}>
                    {renderAnimatedLinkContent('Travel Packages')}
                  </Link>
                </li>

                <li id="menu-item-487" className="menu-item menu-item-type-post_type_archive menu-item-object-jobs level-1 menu-item-487">
                  <a href="https://columbus-travel.com/jobs/">
                    {renderAnimatedLinkContent('Careers')}
                  </a>
                </li>

                <li id="menu-item-184" className="menu-item menu-item-type-post_type menu-item-object-page level-1 menu-item-184">
                  <Link href="/#latest-news" onClick={() => setMenuOpen(false)}>
                    {renderAnimatedLinkContent('News & Travel Insights')}
                  </Link>
                </li>

                <li
                  id="menu-item-158"
                  className={`menu-item menu-item-type-post_type menu-item-object-page level-1 menu-item-158${
                    isContact ? ' current-menu-item page_item page-item-156 current_page_item' : ''
                  }`}
                >
                  <Link href="/contact-us" aria-current={isContact ? 'page' : undefined} onClick={() => setMenuOpen(false)}>
                    {renderAnimatedLinkContent('Contact Us')}
                  </Link>
                </li>

                <li id="menu-item-474" className="hideDesktop menu-item menu-item-type-post_type menu-item-object-page level-1 menu-item-474">
                  <Link href="/plan-your-trip" onClick={() => setMenuOpen(false)}>
                    {renderAnimatedLinkContent('Plan Your Trip')}
                  </Link>
                </li>
              </ul>
            </div>
          </nav>

          <div className="mega-menu-social position-absolute">
            <ul id="menu-social-menu" className="social-menu-list">
              <li id="menu-item-842" className="menu-item menu-item-type-custom menu-item-object-custom level-1 menu-item-842">
                <a href="https://wa.me/923343761321" target="_blank" rel="noopener noreferrer">
                  WhatsApp
                </a>
              </li>
              <li id="menu-item-33" className="menu-item menu-item-type-custom menu-item-object-custom level-1 menu-item-33">
                <a href="https://www.instagram.com/joylandtravels" target="_blank" rel="noopener noreferrer">
                  Instagram
                </a>
              </li>
              <li id="menu-item-34" className="menu-item menu-item-type-custom menu-item-object-custom level-1 menu-item-34">
                <a href="https://www.facebook.com/joylandtravels" target="_blank" rel="noopener noreferrer">
                  Facebook
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div className="container-fluid g-0">
        <div className="row align-items-center">
          <div className="col-12 col-md-6">
            <div id="header-left" className="position-relative d-flex flex-wrap align-items-center z-index-1">
              <div id="logo" className="logo text-center">
                <div className="site-logo">
                  <Link href="/" className="custom-logo-link" rel="home" aria-current={isHome ? 'page' : undefined}>
                    <img
                      width={isHome ? 142 : 132}
                      height={isHome ? 142 : 132}
                      src="/assets/images/na-bg.png"
                      className="custom-logo"
                      alt="Joyland Travels & Tours"
                      decoding="async"
                      style={{ objectFit: 'contain' }}
                    />
                  </Link>
                </div>
              </div>
            </div>
          </div>

          <div className="col-12 col-md-6">
            <div id="header-right" className="position-fixed d-flex flex-wrap align-items-center justify-content-end z-index-2">
              <div
                id="menu-toggle"
                className={`position-relative d-flex align-items-center justify-content-center me-lg-4 me-2 border-radius-50${
                  menuOpen ? ' active' : ''
                }`}
                role="button"
                tabIndex={0}
                aria-label="Toggle navigation"
                onClick={handleToggleMenu}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setMenuOpen((prev) => !prev);
                    setServicesSubOpen(false);
                  }
                }}
              >
                <div className="position-relative d-flex flex-column flex-wrap align-items-center">
                  <span className="position-relative d-inline-flex menu-line top transition" />
                  <span className="position-relative d-inline-flex menu-line mid transition" />
                  <span className="position-relative d-inline-flex menu-line bot transition" />
                </div>
              </div>

              {showPlanYourTrip && (
                <Link href="/plan-your-trip" className="d-flex button-wrapper">
                  <span className="button line-height1 d-flex align-items-center justify-content-center position-relative text-18 c-dark-blue font-500">
                    PLAN YOUR TRIP
                  </span>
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
                        <mask id="mask0_589_860_hdr" style={{ maskType: 'alpha' }} maskUnits="userSpaceOnUse" x="-1" y="0" width="48" height="47">
                          <circle cx="23.2569" cy="23.4587" r="23.2594" fill="#fff" />
                        </mask>
                        <g mask="url(#mask0_589_860_hdr)">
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
                </Link>
              )}
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
