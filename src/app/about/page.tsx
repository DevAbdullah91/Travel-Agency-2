import type { Metadata } from 'next';
import PageShell from '@/components/PageShell';
import SiteHeader from '@/components/SiteHeader';
import SiteFooter from '@/components/SiteFooter';

export const metadata: Metadata = {
  title: 'About - Joyland Travel & Tours',
  description:
    "Joyland Travel & Tours (DTS Licence No. 6185) — delivering reliable, high-quality, and cost-effective travel solutions tailored to our customers' needs.",
};

export default function AboutPage() {
  return (
    <PageShell bodyClass="wp-singular page-template page-template-template-about page-template-template-about-php page page-id-2 wp-custom-logo wp-theme-columbus-travel">
      <SiteHeader />

      <section id="inner-hero" className="pad-30 pad-sm-20 mt-170 position-relative">
        <div className="inner d-flex h-100 align-items-center justify-content-center position-relative">
          <div className="fit-img inner-hero-square position-absolute start-0 reveal reveal-left">
            <picture>
              <source srcSet="/assets/images/about/hero-square.jpg.webp" type="image/webp" />
              <img width={230} height={230} src="/assets/images/about/hero-square.jpg" className="" alt="" decoding="async" />
            </picture>
          </div>
          <div className="fit-img inner-hero-landscape position-absolute reveal reveal-top">
            <picture>
              <source srcSet="/assets/images/about/hero-landscape.jpg.webp" type="image/webp" />
              <img width={350} height={135} src="/assets/images/about/hero-landscape.jpg" className="" alt="" decoding="async" />
            </picture>
          </div>
          <div className="fit-img inner-hero-portrait position-absolute end-0 reveal reveal-right">
            <picture>
              <source srcSet="/assets/images/about/hero-portrait.jpg.webp" type="image/webp" />
              <img width={233} height={487} src="/assets/images/about/hero-portrait.jpg" className="" alt="" decoding="async" />
            </picture>
          </div>
          <div className="content text-center reveal reveal-bottom">
            <h2 className="text-26 font-600 c-light-blue mb-lg-5 mb-3">Mission</h2>
            <div className="desc mt-50 text-60 font-500 c-dark-blue">
              <p>
                Delivering <strong>the most reliable, high-quality, and cost-effective</strong> travel&#x2028;solutions tailored to our customers’ needs.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section id="our-vision" className="pad-30 pad-sm-20 mb-170">
        <div className="row position-relative">
          <div className="col-11">
            <div
              className="inner reveal reveal-left"
              style={{ backgroundImage: "url('/assets/images/about/vision-bg.jpg')" }}
            />
          </div>
          <div className="content position-absolute c-white reveal reveal-bottom">
            <div className="row">
              <h2 className="text-40 font-500">OUR VISION</h2>
            </div>
            <div className="row">
              <h2 className="text-25 font-500 mb-0">
                <p>
                  To become <strong>the world’s leading travel agency</strong> by delivering continuous{' '}
                  <strong>innovation, exceptional service, and unmatched value</strong>.
                </p>
              </h2>
            </div>
          </div>
          <div className="fit-img about-vision-square position-absolute reveal reveal-diagonal">
            <picture>
              <source srcSet="/assets/images/about/vision-square.jpg.webp" type="image/webp" />
              <img width={314} height={338} src="/assets/images/about/vision-square.jpg" className="" alt="" decoding="async" />
            </picture>
          </div>
        </div>
      </section>

      <section id="our-values" className="pad-30 pad-sm-20 pt-100 mb-100">
        <div className="row">
          <h2 className="text-40 font-500 reveal reveal-bottom c-dark-blue">OUR VALUES</h2>
        </div>
        <div className="row">
          <div className="col-md-5 col-12 overflow-hidden">
            <div className="our-values-left reveal reveal-left c-dark-blue">
              <div className="fit-img about-values-left-img mb-md-5 mb-4">
                <picture>
                  <source srcSet="/assets/images/about/values-left.jpg.webp" type="image/webp" />
                  <img width={576} height={378} src="/assets/images/about/values-left.jpg" className="" alt="" decoding="async" />
                </picture>
              </div>
              <div className="text-25 font-500 desc mb-4 mb-md-0">
                <p>
                  Our company is unwavering in its commitment to our core values, with{' '}
                  <strong>integrity at the heart of everything we do</strong>. We prioritise{' '}
                  <strong>honesty, transparency, and ethical conduct</strong> in every aspect of our business, ensuring{' '}
                  <strong>trust and accountability in all our actions</strong>.
                </p>
              </div>
            </div>
          </div>
          <div className="col-md-7 col-12 overflow-hidden d-flex justify-content-lg-end justify-content-start">
            <div className="our-values-right reveal reveal-right">
              <div className="fit-img about-values-right-img mb-5">
                <picture>
                  <source srcSet="/assets/images/about/values-right.jpg.webp" type="image/webp" />
                  <img width={747} height={491} src="/assets/images/about/values-right.jpg" className="" alt="" decoding="async" />
                </picture>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="experience-expertise" className="c-dark-blue reveal reveal-bottom">
        <h2 className="text-25 font-600 mb-0 line-height1">A wealth of experience and expertise</h2>

        <div className="inner d-flex align-items-center">
          <div className="number-area d-flex align-items-end">
            <div className="text-140 font-500 line-height1 number">27</div>
            <div className="text-18 font-500 number-title ms-4">Τravel Consultants&#x2028;Worldwide</div>
          </div>
          <div className="desc text-24 font-400">
            Joyland Travel &amp; Tours (DTS Licence No. 6185), headquartered at Balad Trade Center-II (BTC-2), Bahadurabad, Karachi, is ideally positioned to address customers’ requirements with flexibility and speed of service while securing competitive airfares and curated tour packages worldwide.
          </div>
        </div>
        <div className="pb-100 hr" />
      </section>

      <section id="global-presence" className="pad-20 z-index-1 pad-block-220 overflow-hidden bg-dark-blue">
        <div className="inner text-center mx-auto">
          <h2 className="c-light-blue text-24 font-600 mb-3">Careers</h2>
          <div className="c-white text-80 font-500 line-height1-2 split-text">
            <p>
              Join our team and be part of a <strong>dynamic, customer-focused travel agency</strong> dedicated to delivering{' '}
              <strong>exceptional experiences</strong>. Whether you’re an experienced travel expert or looking to start your career in the industry, we offer{' '}
              <strong>exciting opportunities to grow and thrive</strong> in a fast-paced, <strong>rewarding environment</strong>.
            </p>
          </div>
          <div className="d-flex justify-content-center">
            <a href="https://columbus-travel.com/jobs/" className="d-flex button-wrapper style2" target="_self">
              <span className="button line-height1 d-flex align-items-center justify-content-center position-relative text-18 c-dark-blue font-500">
                VIEW JOB POSTINGS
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
      </section>

      <SiteFooter backgroundImage="/assets/images/travel-packages/footer-bg.png" />
    </PageShell>
  );
}
