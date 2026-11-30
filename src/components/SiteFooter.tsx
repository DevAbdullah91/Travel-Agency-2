import React from 'react';
import Link from 'next/link';

interface SiteFooterProps {
  backgroundImage?: string;
  children?: React.ReactNode;
}

export default function SiteFooter({ children }: SiteFooterProps) {
  return (
    <>
      {children}
      <footer className="jl-footer">
        <div className="jl-container">
          <div className="jl-footer-grid">
            {/* Column 1: Brand & Bio */}
            <div>
              <Link href="/" className="d-inline-flex align-items-center gap-3 mb-3">
                <span
                  style={{
                    width: '66px',
                    height: '66px',
                    borderRadius: '16px',
                    background: '#ffffff',
                    padding: '6px',
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    boxShadow: '0 10px 26px rgba(0, 0, 0, 0.24)',
                  }}
                >
                  <img
                    src="/assets/images/na-bg.png"
                    alt="Joyland Travel & Tours"
                    width={58}
                    height={58}
                    style={{ width: '100%', height: '100%', objectFit: 'contain' }}
                  />
                </span>
                <span>
                  <strong className="d-block text-white" style={{ fontSize: '20px', letterSpacing: '-0.01em' }}>
                    JOYLAND
                  </strong>
                  <span style={{ fontSize: '12px', color: '#f59e0b', fontWeight: 600, letterSpacing: '0.12em' }}>
                    TRAVEL &amp; TOURS
                  </span>
                </span>
              </Link>

              <p style={{ fontSize: '14.5px', lineHeight: 1.65, color: 'rgba(254, 248, 237, 0.78)', maxWidth: '340px' }}>
                Licensed travel specialists based in Karachi, Pakistan — delivering trusted air ticketing, Umrah &amp;
                spiritual packages, executive travel, visas, and bespoke holidays worldwide.
              </p>

              <div
                className="d-inline-flex align-items-center gap-2 px-3 py-2 mt-2"
                style={{
                  borderRadius: '999px',
                  background: 'rgba(245, 158, 11, 0.16)',
                  border: '1px solid rgba(245, 158, 11, 0.35)',
                  color: '#fde68a',
                  fontSize: '12.5px',
                  fontWeight: 600,
                }}
              >
                DTS Licence No. 6185 · Verified Agency
              </div>

              <div className="d-flex flex-wrap gap-2 mt-4">
                <a
                  href="https://wa.me/923343761321"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="jl-btn jl-btn--outline-light jl-btn--sm"
                >
                  WhatsApp
                </a>
                <a
                  href="https://www.instagram.com/joylandtravels"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="jl-btn jl-btn--outline-light jl-btn--sm"
                >
                  Instagram
                </a>
                <a
                  href="https://www.facebook.com/joylandtravels"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="jl-btn jl-btn--outline-light jl-btn--sm"
                >
                  Facebook
                </a>
              </div>
            </div>

            {/* Column 2: Quick Links */}
            <div>
              <h3 className="jl-footer-title">Quick Links</h3>
              <ul className="jl-footer-links">
                <li>
                  <Link href="/">Home</Link>
                </li>
                <li>
                  <Link href="/about">About Us</Link>
                </li>
                <li>
                  <Link href="/services">Our Services</Link>
                </li>
                <li>
                  <Link href="/travel-packages">Travel Packages</Link>
                </li>
                <li>
                  <Link href="/plan-your-trip">Plan Your Trip &amp; Track Booking</Link>
                </li>
                <li>
                  <Link href="/contact-us">Contact Us</Link>
                </li>
              </ul>
            </div>

            {/* Column 3: Core Services */}
            <div>
              <h3 className="jl-footer-title">Travel Services</h3>
              <ul className="jl-footer-links">
                <li>
                  <Link href="/services">Executive &amp; Maritime Travel</Link>
                </li>
                <li>
                  <Link href="/services">Worldwide Air Ticketing</Link>
                </li>
                <li>
                  <Link href="/services">Global Hotel Reservations</Link>
                </li>
                <li>
                  <Link href="/travel-packages?category=umrah">Umrah &amp; Haramain Stays</Link>
                </li>
                <li>
                  <Link href="/services">Visit &amp; Tourist Visas</Link>
                </li>
                <li>
                  <Link href="/services">Logistics &amp; Group Tours</Link>
                </li>
              </ul>
            </div>

            {/* Column 4: Karachi Office */}
            <div>
              <h3 className="jl-footer-title">Karachi Head Office</h3>
              <div className="d-grid gap-3" style={{ fontSize: '14.5px', color: 'rgba(254, 248, 237, 0.82)' }}>
                <div>
                  <strong className="d-block text-white mb-1">Office Address</strong>
                  BALAD TRADE CENTER-II (BTC-2), 7th Floor, Office No. 701, 114 Alamgir Road, Bahadurabad, Karachi
                  74800, Pakistan.
                </div>
                <div>
                  <strong className="d-block text-white mb-1">Phone / WhatsApp</strong>
                  <a href="tel:+923343761321" style={{ color: '#7dd3fc', fontWeight: 600 }}>
                    0334-3761321
                  </a>{' '}
                  ·{' '}
                  <a
                    href="https://wa.me/923343761321"
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{ color: '#fde68a', fontWeight: 600 }}
                  >
                    Chat on WhatsApp ↗
                  </a>
                </div>
                <div>
                  <strong className="d-block text-white mb-1">Email Desk</strong>
                  <a href="mailto:joylandtravel@gmail.com" style={{ color: '#7dd3fc', fontWeight: 600 }}>
                    joylandtravel@gmail.com
                  </a>
                </div>
              </div>
            </div>
          </div>

          <div className="jl-footer-bottom">
            <div>© 2026 Joyland Travel &amp; Tours · DTS Licence No. 6185. All rights reserved.</div>
            <div>
              Crafted with care ·{' '}
              <a
                href="https://www.nexeagent.com/"
                target="_blank"
                rel="noopener noreferrer"
                style={{ color: '#7dd3fc', fontWeight: 600 }}
              >
                NexeAgent
              </a>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
