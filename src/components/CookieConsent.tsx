'use client';

import React, { useEffect, useState } from 'react';

interface Preferences {
  functional: boolean;
  analytics: boolean;
  marketing: boolean;
}

export default function CookieConsent() {
  const [bannerVisible, setBannerVisible] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [floatingVisible, setFloatingVisible] = useState(false);
  const [analytics, setAnalytics] = useState(false);
  const [marketing, setMarketing] = useState(false);

  useEffect(() => {
    try {
      const match = document.cookie.match(/(?:^|;\s*)rfc_prefs=([^;]+)/);
      if (match) {
        const raw = decodeURIComponent(match[1]);
        const json = raw.startsWith('b64.') ? JSON.parse(atob(raw.slice(4))) : JSON.parse(raw);
        setAnalytics(Boolean(json?.analytics));
        setMarketing(Boolean(json?.marketing));
        setFloatingVisible(true);
        setBannerVisible(false);
      } else {
        setBannerVisible(true);
      }
    } catch {
      setBannerVisible(true);
    }
  }, []);

  const persistPrefs = (prefs: Preferences) => {
    try {
      const expires = new Date(Date.now() + 182 * 24 * 60 * 60 * 1000).toUTCString();
      const payload = 'b64.' + btoa(JSON.stringify(prefs));
      document.cookie = `rfc_prefs=${payload};expires=${expires};path=/;SameSite=Lax`;
    } catch {
      // ignore cookie write failures
    }
    setAnalytics(prefs.analytics);
    setMarketing(prefs.marketing);
    setBannerVisible(false);
    setModalOpen(false);
    setFloatingVisible(true);
  };

  return (
    <>
      <div className="rfc-backdrop" data-rfc-backdrop="" hidden={!modalOpen} />

      <div
        className="rfc-consent rfc-pos-bottom"
        role="dialog"
        aria-live="polite"
        aria-label="We use cookies"
        data-rfc-banner=""
        hidden={!bannerVisible}
      >
        <button
          type="button"
          className="rfc-close"
          data-rfc-close=""
          aria-label="Close"
          onClick={() => setBannerVisible(false)}
        >
          ✕
        </button>
        <div className="rfc-inner">
          <div className="rfc-copy">
            <strong>We use cookies</strong>
            <p>
              We use cookies to improve your experience. You can accept all, reject all, or customize your choices.{' '}
              <a
                href="https://columbus-travel.com/privacy-policy/"
                className="rfc-link"
                target="_blank"
                rel="noopener noreferrer"
              >
                Read our Privacy Policy
              </a>
            </p>
          </div>
          <div className="rfc-actions">
            <button
              type="button"
              className="rfc-btn rfc-accept-all"
              onClick={() => persistPrefs({ functional: true, analytics: true, marketing: true })}
            >
              Accept all
            </button>
            <button
              type="button"
              className="rfc-btn rfc-customize"
              onClick={() => setModalOpen(true)}
            >
              Customize
            </button>
            <button
              type="button"
              className="rfc-btn rfc-reject-all"
              onClick={() => persistPrefs({ functional: true, analytics: false, marketing: false })}
            >
              Reject all
            </button>
          </div>
        </div>
      </div>

      <div
        className="rfc-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="rfc-modal-title"
        data-rfc-modal=""
        hidden={!modalOpen}
      >
        <div className="rfc-modal-backdrop" data-rfc-close="" onClick={() => setModalOpen(false)} />
        <div className="rfc-modal-card" role="document" tabIndex={-1}>
          <button
            type="button"
            className="rfc-close rfc-close-modal"
            data-rfc-close=""
            aria-label="Close"
            onClick={() => setModalOpen(false)}
          >
            ✕
          </button>
          <h2 id="rfc-modal-title">Cookie preferences</h2>
          <p className="rfc-preferences-desc">
            Enable or disable optional categories below. Functional cookies are always on.
          </p>
          <form
            className="rfc-form"
            data-rfc-form=""
            onSubmit={(e) => {
              e.preventDefault();
              persistPrefs({ functional: true, analytics, marketing });
            }}
          >
            <div className="rfc-row">
              <div className="rfc-col">
                <label htmlFor="rfc-cat-functional">
                  <strong>Functional</strong>
                </label>
                <div className="rfc-desc">
                  These cookies are essential for the website to work properly. They enable basic features such as page navigation, access to secure areas, and saving your preferences.
                </div>
              </div>
              <div className="rfc-col rfc-col-toggle">
                <input type="checkbox" id="rfc-cat-functional" checked disabled />
                <span className="rfc-required">Required</span>
              </div>
            </div>

            <div className="rfc-row">
              <div className="rfc-col">
                <label htmlFor="rfc-cat-analytics">
                  <strong>Analytics</strong>
                </label>
                <div className="rfc-desc">
                  These cookies help us understand how visitors interact with our website by collecting and reporting information anonymously. The insights allow us to improve performance and user experience.
                </div>
              </div>
              <div className="rfc-col rfc-col-toggle">
                <label className="rfc-switch">
                  <input
                    type="checkbox"
                    name="categories[analytics]"
                    id="rfc-cat-analytics"
                    checked={analytics}
                    onChange={(e) => setAnalytics(e.target.checked)}
                  />
                  <span className="rfc-slider" aria-hidden="true" />
                </label>
              </div>
            </div>

            <div className="rfc-row">
              <div className="rfc-col">
                <label htmlFor="rfc-cat-marketing">
                  <strong>Marketing</strong>
                </label>
                <div className="rfc-desc">
                  These cookies are used to track visitors across websites. The intention is to display ads and content that are more relevant and engaging to each user.
                </div>
              </div>
              <div className="rfc-col rfc-col-toggle">
                <label className="rfc-switch">
                  <input
                    type="checkbox"
                    name="categories[marketing]"
                    id="rfc-cat-marketing"
                    checked={marketing}
                    onChange={(e) => setMarketing(e.target.checked)}
                  />
                  <span className="rfc-slider" aria-hidden="true" />
                </label>
              </div>
            </div>

            <div className="rfc-actions rfc-actions-end">
              <button
                type="button"
                className="rfc-btn rfc-accept-all"
                onClick={() => persistPrefs({ functional: true, analytics: true, marketing: true })}
              >
                Accept all
              </button>
              <button type="submit" className="rfc-btn rfc-save">
                Save choices
              </button>
              <button
                type="button"
                className="rfc-btn rfc-reject-all"
                onClick={() => persistPrefs({ functional: true, analytics: false, marketing: false })}
              >
                Reject all
              </button>
            </div>
          </form>
        </div>
      </div>

      <button
        className="rfc-floating"
        data-rfc-open=""
        aria-label="Open cookie preferences"
        hidden={!floatingVisible}
        onClick={() => setModalOpen(true)}
      >
        🥠
      </button>
    </>
  );
}
