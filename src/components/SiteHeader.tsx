'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

interface SiteHeaderProps {
  showPlanYourTrip?: boolean;
}

const SERVICE_LINKS = [
  { label: 'Executive & Corporate Travel', href: '/services#services-explorer', desc: 'VIP itineraries & 24/7 desk' },
  { label: 'Air Ticketing & Flights', href: '/services#services-explorer', desc: 'Worldwide & marine airfares' },
  { label: 'Global Hotel Stays', href: '/services#services-explorer', desc: 'Handpicked 3★ to 5★ hotels' },
  { label: 'Umrah & Spiritual Travel', href: '/travel-packages?category=umrah', desc: 'Haramain stays, visa & Ziyarat' },
  { label: 'Visa Consultancy', href: '/services#services-explorer', desc: 'Visit & tourist visa guidance' },
  { label: 'Logistics & Transfers', href: '/services#services-explorer', desc: 'Seamless ground coordination' },
];

export default function SiteHeader({ showPlanYourTrip = true }: SiteHeaderProps) {
  const pathname = usePathname();
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const dropdownRef = useRef<HTMLLIElement | null>(null);

  useEffect(() => {
    setDrawerOpen(false);
    setServicesOpen(false);
    setMobileServicesOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 14);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setDrawerOpen(false);
        setServicesOpen(false);
      }
    };
    const onDocClick = (e: MouseEvent) => {
      if (servicesOpen && dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setServicesOpen(false);
      }
    };
    document.addEventListener('keydown', onKeyDown);
    document.addEventListener('click', onDocClick);
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('click', onDocClick);
    };
  }, [servicesOpen]);

  useEffect(() => {
    document.body.style.overflow = drawerOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [drawerOpen]);

  const isHome = pathname === '/';
  const isAbout = pathname === '/about';
  const isServices = pathname === '/services';
  const isPackages = pathname === '/travel-packages';
  const isContact = pathname === '/contact-us';

  return (
    <header className="jl-header-wrap">
      {/* Top Utility Bar */}
      <div className="jl-topbar">
        <div className="jl-container jl-topbar-inner">
          <div className="jl-topbar-group">
            <span className="jl-topbar-badge">
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
              </svg>
              DTS Licence No. 6185
            </span>
            <span className="jl-topbar-item jl-topbar-hide-sm">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                <circle cx="12" cy="10" r="3" />
              </svg>
              Bahadurabad, Karachi · Pakistan
            </span>
          </div>

          <div className="jl-topbar-group">
            <a href="tel:+923343761321" className="jl-topbar-item">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
              </svg>
              0334-3761321
            </a>
            <a
              href="mailto:joylandtravel@gmail.com"
              className="jl-topbar-item jl-topbar-hide-sm"
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                <polyline points="22,6 12,13 2,6" />
              </svg>
              joylandtravel@gmail.com
            </a>
            <a
              href="https://wa.me/923343761321"
              target="_blank"
              rel="noopener noreferrer"
              className="jl-topbar-item"
              aria-label="WhatsApp Joyland Travel"
            >
              WhatsApp ↗
            </a>
          </div>
        </div>
      </div>

      {/* Main Sticky Navbar */}
      <nav className={`jl-navbar${scrolled ? ' is-scrolled' : ''}`} aria-label="Main Navigation">
        <div className="jl-container jl-navbar-inner">
          <Link href="/" className="jl-brand" aria-current={isHome ? 'page' : undefined}>
            <span className="jl-brand-logo-box">
              <img
                src="/assets/images/na-bg.png"
                alt="Joyland Travels & Tours"
                width={52}
                height={52}
              />
            </span>
            <span className="jl-brand-text">
              <span className="jl-brand-name">JOYLAND</span>
              <span className="jl-brand-sub">Travels &amp; Tours</span>
            </span>
          </Link>

          <ul className="jl-nav-links">
            <li className="jl-nav-item">
              <Link href="/" className={`jl-nav-link${isHome ? ' is-active' : ''}`}>
                Home
              </Link>
            </li>
            <li className="jl-nav-item">
              <Link href="/about" className={`jl-nav-link${isAbout ? ' is-active' : ''}`}>
                About Us
              </Link>
            </li>
            <li className="jl-nav-item" ref={dropdownRef}>
              <div className="d-flex align-items-center">
                <Link href="/services" className={`jl-nav-link${isServices ? ' is-active' : ''}`}>
                  Services
                </Link>
                <button
                  type="button"
                  aria-label="Toggle Services Menu"
                  aria-expanded={servicesOpen}
                  onClick={(e) => {
                    e.stopPropagation();
                    setServicesOpen((prev) => !prev);
                  }}
                  style={{
                    border: 0,
                    background: 'transparent',
                    color: '#262262',
                    padding: '6px 6px 6px 0',
                    cursor: 'pointer',
                    display: 'inline-flex',
                    alignItems: 'center',
                  }}
                >
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4">
                    <polyline points="6 9 12 15 18 9" />
                  </svg>
                </button>
              </div>
              <div className={`jl-nav-dropdown${servicesOpen ? ' is-open' : ''}`}>
                {SERVICE_LINKS.map((item) => (
                  <Link
                    key={item.label}
                    href={item.href}
                    className="jl-dropdown-link"
                    onClick={() => setServicesOpen(false)}
                  >
                    <span>
                      <strong className="d-block" style={{ fontSize: '14px', fontWeight: 600 }}>
                        {item.label}
                      </strong>
                      <small style={{ fontSize: '12px', color: '#525475' }}>{item.desc}</small>
                    </span>
                    <span aria-hidden="true">→</span>
                  </Link>
                ))}
              </div>
            </li>
            <li className="jl-nav-item">
              <Link href="/travel-packages" className={`jl-nav-link${isPackages ? ' is-active' : ''}`}>
                Travel Packages
              </Link>
            </li>
            <li className="jl-nav-item">
              <Link href="/#travel-regions" className="jl-nav-link">
                Destinations
              </Link>
            </li>
            <li className="jl-nav-item">
              <Link href="/#travel-faqs" className="jl-nav-link">
                FAQs
              </Link>
            </li>
            <li className="jl-nav-item">
              <Link href="/contact-us" className={`jl-nav-link${isContact ? ' is-active' : ''}`}>
                Contact Us
              </Link>
            </li>
          </ul>

          <div className="jl-nav-actions">
            {showPlanYourTrip && (
              <Link href="/plan-your-trip" className="jl-btn jl-btn--primary jl-btn--sm jl-nav-cta-desktop">
                Plan Your Trip
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                  <line x1="5" y1="12" x2="19" y2="12" />
                  <polyline points="12 5 19 12 12 19" />
                </svg>
              </Link>
            )}
            <button
              type="button"
              className="jl-mobile-toggle"
              aria-label="Open navigation menu"
              aria-expanded={drawerOpen}
              onClick={() => setDrawerOpen(true)}
            >
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                <line x1="3" y1="6" x2="21" y2="6" />
                <line x1="3" y1="12" x2="21" y2="12" />
                <line x1="3" y1="18" x2="21" y2="18" />
              </svg>
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Navigation Drawer */}
      <div
        className={`jl-mobile-backdrop${drawerOpen ? ' is-open' : ''}`}
        onClick={() => setDrawerOpen(false)}
        aria-hidden={!drawerOpen}
      />
      <aside
        className={`jl-mobile-drawer${drawerOpen ? ' is-open' : ''}`}
        aria-label="Mobile Navigation"
        aria-hidden={!drawerOpen}
      >
        <div>
          <div className="d-flex align-items-center justify-content-between pb-3 mb-3 border-bottom">
            <Link href="/" className="jl-brand" onClick={() => setDrawerOpen(false)}>
              <span className="jl-brand-logo-box" style={{ width: '46px', height: '46px' }}>
                <img src="/assets/images/na-bg.png" alt="Joyland Travels & Tours" width={42} height={42} />
              </span>
              <span className="jl-brand-text">
                <span className="jl-brand-name" style={{ fontSize: '16px' }}>JOYLAND</span>
                <span className="jl-brand-sub">DTS Licence #6185</span>
              </span>
            </Link>
            <button
              type="button"
              onClick={() => setDrawerOpen(false)}
              aria-label="Close navigation menu"
              style={{
                width: '40px',
                height: '40px',
                borderRadius: '12px',
                border: '1px solid rgba(38,34,98,0.16)',
                background: '#fef8ed',
                color: '#262262',
                cursor: 'pointer',
              }}
            >
              ✕
            </button>
          </div>

          <ul className="list-unstyled m-0 p-0 d-grid gap-1">
            <li>
              <Link
                href="/"
                className="d-block px-3 py-2 rounded-3 fw-semibold"
                style={{ color: isHome ? '#27aae1' : '#262262', fontSize: '16px' }}
                onClick={() => setDrawerOpen(false)}
              >
                Home
              </Link>
            </li>
            <li>
              <Link
                href="/about"
                className="d-block px-3 py-2 rounded-3 fw-semibold"
                style={{ color: isAbout ? '#27aae1' : '#262262', fontSize: '16px' }}
                onClick={() => setDrawerOpen(false)}
              >
                About Us
              </Link>
            </li>
            <li>
              <div className="d-flex align-items-center justify-content-between px-3 py-2">
                <Link
                  href="/services"
                  className="fw-semibold"
                  style={{ color: isServices ? '#27aae1' : '#262262', fontSize: '16px' }}
                  onClick={() => setDrawerOpen(false)}
                >
                  Services
                </Link>
                <button
                  type="button"
                  onClick={() => setMobileServicesOpen((p) => !p)}
                  aria-label="Expand Services"
                  style={{
                    border: 0,
                    background: '#fef8ed',
                    color: '#262262',
                    borderRadius: '8px',
                    width: '32px',
                    height: '32px',
                    cursor: 'pointer',
                  }}
                >
                  {mobileServicesOpen ? '−' : '+'}
                </button>
              </div>
              {mobileServicesOpen && (
                <div className="ps-4 pb-2 d-grid gap-1">
                  {SERVICE_LINKS.map((s) => (
                    <Link
                      key={s.label}
                      href={s.href}
                      className="py-1 text-14"
                      style={{ color: '#525475', fontSize: '14px' }}
                      onClick={() => setDrawerOpen(false)}
                    >
                      {s.label}
                    </Link>
                  ))}
                </div>
              )}
            </li>
            <li>
              <Link
                href="/travel-packages"
                className="d-block px-3 py-2 rounded-3 fw-semibold"
                style={{ color: isPackages ? '#27aae1' : '#262262', fontSize: '16px' }}
                onClick={() => setDrawerOpen(false)}
              >
                Travel Packages
              </Link>
            </li>
            <li>
              <Link
                href="/#travel-regions"
                className="d-block px-3 py-2 rounded-3 fw-semibold"
                style={{ color: '#262262', fontSize: '16px' }}
                onClick={() => setDrawerOpen(false)}
              >
                Destinations
              </Link>
            </li>
            <li>
              <Link
                href="/#travel-faqs"
                className="d-block px-3 py-2 rounded-3 fw-semibold"
                style={{ color: '#262262', fontSize: '16px' }}
                onClick={() => setDrawerOpen(false)}
              >
                Travel FAQs
              </Link>
            </li>
            <li>
              <Link
                href="/contact-us"
                className="d-block px-3 py-2 rounded-3 fw-semibold"
                style={{ color: isContact ? '#27aae1' : '#262262', fontSize: '16px' }}
                onClick={() => setDrawerOpen(false)}
              >
                Contact Us
              </Link>
            </li>
          </ul>

          <div className="mt-4 pt-3 border-top d-grid gap-2">
            <Link
              href="/plan-your-trip"
              className="jl-btn jl-btn--primary w-100"
              onClick={() => setDrawerOpen(false)}
            >
              Plan Your Trip →
            </Link>
            <a
              href="https://wa.me/923343761321"
              target="_blank"
              rel="noopener noreferrer"
              className="jl-btn jl-btn--outline w-100"
            >
              WhatsApp: 0334-3761321
            </a>
          </div>
        </div>

        <div className="pt-4 mt-4 border-top" style={{ fontSize: '13px', color: '#525475' }}>
          <div className="fw-semibold" style={{ color: '#262262' }}>
            Joyland Travel &amp; Tours
          </div>
          <div>BTC-2, 7th Floor, Office 701, Bahadurabad, Karachi</div>
          <div className="mt-2 d-flex gap-3">
            <a href="https://www.facebook.com/joylandtravels" target="_blank" rel="noopener noreferrer" style={{ color: '#27aae1' }}>
              Facebook
            </a>
            <a href="https://www.instagram.com/joylandtravels" target="_blank" rel="noopener noreferrer" style={{ color: '#27aae1' }}>
              Instagram
            </a>
          </div>
        </div>
      </aside>
    </header>
  );
}
