import type { Metadata } from 'next';
import Link from 'next/link';
import PageShell from '@/components/PageShell';
import SiteHeader from '@/components/SiteHeader';
import SiteFooter from '@/components/SiteFooter';

export const metadata: Metadata = {
  title: 'About Us - Joyland Travel & Tours',
  description:
    'Joyland Travel & Tours (DTS Licence No. 6185) — delivering reliable, high-quality, and cost-effective travel solutions from Bahadurabad, Karachi.',
};

const CORE_VALUES = [
  {
    num: '01',
    title: 'Integrity First',
    desc: 'Honesty, transparency, and ethical conduct sit at the heart of every fare quote, itinerary, and client partnership.',
  },
  {
    num: '02',
    title: 'Accountability & Trust',
    desc: 'Registered under DTS Licence No. 6185, we take full ownership of your travel arrangements from departure to return.',
  },
  {
    num: '03',
    title: 'Precision & Speed',
    desc: 'Fast turnaround on complex multi-city airfares, maritime crew movements, visa guidance, and last-minute schedule changes.',
  },
  {
    num: '04',
    title: 'Value Without Compromise',
    desc: 'Tailored hotel tiers, airline options, and curated holiday packages crafted for maximum comfort within your budget.',
  },
];

export default function AboutPage() {
  return (
    <PageShell bodyClass="jl-site">
      <SiteHeader />

      {/* Inner Hero */}
      <section className="jl-page-hero">
        <div className="jl-container">
          <div className="jl-page-hero-grid">
            <div>
              <span className="jl-eyebrow jl-eyebrow--light">About Us · DTS Licence No. 6185</span>
              <h1 className="jl-h1 text-white">
                Delivering Reliable, <span className="jl-text-accent">High-Quality</span> Travel Solutions
              </h1>
              <p className="jl-hero-sub">
                Our mission is delivering the most reliable, high-quality, and cost-effective travel solutions tailored
                to corporate executives, maritime crews, Umrah pilgrims, and leisure travelers worldwide.
              </p>
              <div className="d-flex flex-wrap gap-3">
                <Link href="/travel-packages" className="jl-btn jl-btn--gold">
                  Explore Packages →
                </Link>
                <Link href="/contact-us" className="jl-btn jl-btn--outline-light">
                  Contact Karachi Office
                </Link>
              </div>
            </div>

            <div className="jl-page-hero-media">
              <img src="/assets/images/about/hero-square.jpg" alt="Global travel destination" />
              <img src="/assets/images/about/hero-portrait.jpg" alt="Hospitality & skyline" />
              <img
                src="/assets/images/about/hero-landscape.jpg"
                alt="Curated travel experience"
                style={{ gridColumn: 'span 2', height: '150px' }}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Our Vision Section */}
      <section className="jl-section jl-section--white">
        <div className="jl-container">
          <div className="row align-items-center g-5">
            <div className="col-12 col-lg-6">
              <div className="position-relative">
                <img
                  src="/assets/images/about/vision-bg.jpg"
                  alt="Joyland Travel Vision"
                  className="w-100"
                  style={{ height: '420px', objectFit: 'cover', borderRadius: '24px' }}
                />
                <div
                  className="bg-white p-3"
                  style={{
                    position: 'absolute',
                    bottom: '-22px',
                    right: '22px',
                    borderRadius: '18px',
                    boxShadow: '0 16px 40px rgba(21,18,61,0.16)',
                    maxWidth: '230px',
                    border: '1px solid rgba(38,34,98,0.1)',
                  }}
                >
                  <img
                    src="/assets/images/about/vision-square.jpg"
                    alt="Travel excellence"
                    style={{ width: '100%', height: '130px', objectFit: 'cover', borderRadius: '12px' }}
                  />
                  <div className="mt-2 fw-semibold" style={{ fontSize: '13px', color: '#262262' }}>
                    Karachi Head Office · Serving Worldwide
                  </div>
                </div>
              </div>
            </div>

            <div className="col-12 col-lg-6">
              <span className="jl-eyebrow jl-eyebrow--gold">Our Vision</span>
              <h2 className="jl-h2 mb-4">
                Setting the Benchmark in <span className="jl-text-accent">Innovation &amp; Care</span>
              </h2>
              <p className="jl-lead mb-4">
                To become a leading global travel partner by delivering continuous innovation, exceptional service, and
                unmatched value across every booking.
              </p>
              <p style={{ color: '#525475', fontSize: '15.5px', lineHeight: 1.7 }}>
                Headquartered at Balad Trade Center-II (BTC-2), 7th Floor, Office No. 701, 114 Alamgir Road,
                Bahadurabad, Karachi, Joyland Travel &amp; Tours combines deep local market expertise with global airline
                and hospitality partnerships — addressing client requirements with flexibility, speed, and dependable
                24/7 support.
              </p>

              <div className="d-flex flex-wrap gap-3 mt-4">
                <Link href="/services" className="jl-btn jl-btn--primary">
                  View Our Services →
                </Link>
                <Link href="/plan-your-trip" className="jl-btn jl-btn--outline">
                  Plan Your Trip
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Our Values */}
      <section className="jl-section jl-section--cream">
        <div className="jl-container">
          <div className="jl-section-header">
            <div style={{ maxWidth: '640px' }}>
              <span className="jl-eyebrow">Our Values</span>
              <h2 className="jl-h2">
                Integrity at the Heart of <span className="jl-text-accent">Everything We Do</span>
              </h2>
              <p className="jl-lead mt-3 mb-0">
                We prioritise honesty, transparency, and ethical conduct in every aspect of our business, ensuring
                trust and accountability in all our actions.
              </p>
            </div>
          </div>

          <div className="row g-4 align-items-stretch mb-4">
            <div className="col-12 col-lg-5">
              <img
                src="/assets/images/about/values-left.jpg"
                alt="Client consultation"
                className="w-100 h-100"
                style={{ minHeight: '280px', maxHeight: '380px', objectFit: 'cover', borderRadius: '22px' }}
              />
            </div>
            <div className="col-12 col-lg-7">
              <img
                src="/assets/images/about/values-right.jpg"
                alt="Global travel destinations"
                className="w-100 h-100"
                style={{ minHeight: '280px', maxHeight: '380px', objectFit: 'cover', borderRadius: '22px' }}
              />
            </div>
          </div>

          <div className="jl-grid-4">
            {CORE_VALUES.map((val) => (
              <div key={val.num} className="jl-pillar-card">
                <span className="jl-eyebrow mb-2">{val.num}</span>
                <h3 className="jl-h3 mb-2" style={{ fontSize: '19px' }}>
                  {val.title}
                </h3>
                <p className="mb-0" style={{ fontSize: '14.5px', color: '#525475' }}>
                  {val.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Experience & Expertise */}
      <section className="jl-section jl-section--navy">
        <div className="jl-container">
          <div className="jl-section-header">
            <div style={{ maxWidth: '660px' }}>
              <span className="jl-eyebrow jl-eyebrow--light">Experience &amp; Expertise</span>
              <h2 className="jl-h2 text-white">
                Backed by Decades of <span className="jl-text-accent">Travel Leadership</span>
              </h2>
            </div>
          </div>

          <div className="jl-grid-4 mb-5">
            <div className="jl-stat-box">
              <div className="jl-stat-num">27+</div>
              <div style={{ color: 'rgba(255,255,255,0.82)', fontSize: '15px' }}>Travel Consultants Worldwide</div>
            </div>
            <div className="jl-stat-box">
              <div className="jl-stat-num">430+</div>
              <div style={{ color: 'rgba(255,255,255,0.82)', fontSize: '15px' }}>Contracted Vessels</div>
            </div>
            <div className="jl-stat-box">
              <div className="jl-stat-num">60,000+</div>
              <div style={{ color: 'rgba(255,255,255,0.82)', fontSize: '15px' }}>Tickets Issued Annually</div>
            </div>
            <div className="jl-stat-box">
              <div className="jl-stat-num">#6185</div>
              <div style={{ color: 'rgba(255,255,255,0.82)', fontSize: '15px' }}>Registered DTS Licence</div>
            </div>
          </div>

          <div className="jl-cta-banner">
            <div style={{ maxWidth: '620px' }}>
              <span className="jl-eyebrow jl-eyebrow--light">Careers &amp; Partnerships</span>
              <h3 className="jl-h2 text-white mb-2" style={{ fontSize: 'clamp(24px, 2.6vw, 34px)' }}>
                Join a Customer-Focused Travel Team
              </h3>
              <p className="mb-0" style={{ color: 'rgba(254,248,237,0.84)', fontSize: '15.5px' }}>
                Whether you are looking to collaborate as a corporate partner or grow your career in travel management,
                connect with our Karachi office today.
              </p>
            </div>
            <div className="d-flex flex-wrap gap-3">
              <Link href="/contact-us" className="jl-btn jl-btn--gold">
                Get in Touch →
              </Link>
              <Link href="/" className="jl-btn jl-btn--outline-light">
                Back to Home
              </Link>
            </div>
          </div>
        </div>
      </section>

      <SiteFooter />
    </PageShell>
  );
}
