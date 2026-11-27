import React from 'react';

interface SiteFooterProps {
  backgroundImage?: string;
  children?: React.ReactNode;
}

export default function SiteFooter({
  backgroundImage = '/assets/images/services/footer-services-bg.png',
  children,
}: SiteFooterProps) {
  return (
    <footer id="footer" className="position-relative z-index-1">
      <div
        className="inner border-white bg-cover"
        style={{ backgroundPosition: 'bottom', backgroundImage: `url('${backgroundImage}')` }}
      >
        {children}

        <div className="footer-gradient container-fluid g-0 pad-inline-40 pb-40 pt-80">
          <div className="row align-items-start justify-content-between">
            <div className="col-12 col-lg-9">
              <h2 className="text-24 font-600 c-white">Get in touch</h2>
              <nav className="social-menu-class">
                <ul id="menu-social-menu-1" className="social-menu-list">
                  <li className="menu-item menu-item-type-custom menu-item-object-custom level-1 menu-item-842">
                    <a href="https://wa.me/923343761321" target="_blank" rel="noopener noreferrer">
                      WhatsApp
                    </a>
                  </li>
                  <li className="menu-item menu-item-type-custom menu-item-object-custom level-1 menu-item-33">
                    <a href="https://www.instagram.com/joylandtravels" target="_blank" rel="noopener noreferrer">
                      Instagram
                    </a>
                  </li>
                  <li className="menu-item menu-item-type-custom menu-item-object-custom level-1 menu-item-34">
                    <a href="https://www.facebook.com/joylandtravels" target="_blank" rel="noopener noreferrer">
                      Facebook
                    </a>
                  </li>
                </ul>
              </nav>
              <a className="email d-block mb-2 c-white text-36 font-500" href="mailto:joylandtravel@gmail.com">
                joylandtravel@gmail.com
              </a>
              <span className="c-white text-36 font-500 me-4 d-inline-block">
                Phone / WhatsApp |{' '}
                <a className="c-white text-decoration-underline" title="Phone / WhatsApp" href="tel:+923343761321">
                  0334-3761321
                </a>
              </span>
              <p className="c-white text-18 font-400 mt-3 mb-2 opacity-90">
                BALAD TRADE CENTER-II (BTC-2), 7th Floor, Office No. 701, 114 Alamgir Road, Bahadurabad, Karachi 74800, Pakistan.
              </p>
              <span
                className="d-inline-block px-3 py-1 text-14 font-600"
                style={{
                  borderRadius: '999px',
                  backgroundColor: 'rgba(255, 255, 255, 0.16)',
                  color: '#ffffff',
                  border: '1px solid rgba(255, 255, 255, 0.25)',
                }}
              >
                JOYLAND TRAVEL &amp; TOURS · DTS Licence No. 6185
              </span>
            </div>
            <div className="col-12 col-lg-3 d-flex justify-content-start justify-content-lg-end mt-4 mt-lg-0">
              <img
                src="/assets/images/na-bg.png"
                alt="Joyland Travel & Tours"
                width={220}
                height={220}
                style={{
                  width: 'clamp(140px, 14vw, 220px)',
                  height: 'auto',
                  objectFit: 'contain',
                  filter: 'drop-shadow(0 8px 24px rgba(255, 255, 255, 0.35))',
                }}
              />
            </div>
          </div>

          <div className="copyright row justify-space-between c-ciel text-24 font-600 mt-100">
            <div className="col-12 col-md-6">
              <p className="text-24 font-600 mb-lg-0 mb-1">©2026 Joyland Travel &amp; Tours · DTS Licence No. 6185</p>
            </div>
            <div className="col-12 col-md-6 text-md-end">
              <p className="text-24 font-600 mb-0">
                Website Made By{' '}
                <a
                  className="c-ciel d-inline-block"
                  href="https://www.ruler.agency/"
                  title="Ruler Digital Agency"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Ruler
                </a>
              </p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
