import type { Metadata } from 'next';
import Script from 'next/script';
import React from 'react';
import CookieConsent from '@/components/CookieConsent';

export const metadata: Metadata = {
  title: 'Home - Joyland Travel & Tours',
  description:
    'Joyland Travel & Tours (DTS Licence No. 6185) - Trusted, Premium & Affordable Travel Solutions from Karachi, Pakistan.',
  icons: {
    icon: [
      { url: '/assets/images/na-bg.png', sizes: '32x32' },
      { url: '/assets/images/na-bg.png', sizes: '192x192' },
    ],
    apple: '/assets/images/white.png',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en-US" style={{ scrollBehavior: 'smooth' }}>
      <head>
        <style
          dangerouslySetInnerHTML={{
            __html: `
              img:is([sizes="auto" i], [sizes^="auto," i]) { contain-intrinsic-size: 3000px 1500px; }
              :root {
                --rfc-bg: #fef8ed;
                --rfc-text: #000000;
                --rfc-acc-bg: #379eda;
                --rfc-acc-text: #262262;
                --rfc-rej-bg: #262262;
                --rfc-rej-text: #ffffff;
                --rfc-cus-bg: #262262;
                --rfc-cus-text: #ffffff;
              }
              .travel-package-info a[href$=".pdf"]::before {
                display: none;
              }
              #wpforms-209-field_1-container {
                position: absolute !important;
                overflow: hidden !important;
                display: inline !important;
                height: 1px !important;
                width: 1px !important;
                z-index: -1000 !important;
                padding: 0 !important;
              }
              #wpforms-209-field_1-container input {
                visibility: hidden;
              }
              #wpforms-conversational-form-page #wpforms-209-field_1-container label {
                counter-increment: none;
              }
            `,
          }}
        />
        <link rel="stylesheet" id="rfc-css-css" href="/assets/css/rfc.css" media="all" />
        <link rel="stylesheet" id="bootstrap-css" href="/assets/css/bootstrap.min.css" media="all" />
        <link rel="stylesheet" id="swiper-css" href="/assets/css/swiper-bundle.min.css" media="all" />
        <link rel="stylesheet" id="magnific-css-css" href="/assets/css/magnific-popup.min.css" media="all" />
        <link rel="stylesheet" id="font-br-firma-css" href="/assets/css/font.css" media="all" />
        <link rel="stylesheet" id="style-css" href="/assets/css/main.css" media="all" />
        <link rel="stylesheet" id="static-map-css" href="/assets/css/static-map.css" media="all" />
        <link rel="stylesheet" id="wpforms-pro-fields-layout-css" href="/assets/css/wpforms/layout.min.css" media="all" />
        <link
          rel="stylesheet"
          id="wpforms-pro-fields-layout-screen-big-css"
          href="/assets/css/wpforms/layout-screen-big.min.css"
          media="(min-width: 601px)"
        />
        <link
          rel="stylesheet"
          id="wpforms-pro-fields-layout-screen-small-css"
          href="/assets/css/wpforms/layout-screen-small.min.css"
          media="(max-width: 600px)"
        />
        <link rel="stylesheet" id="wpforms-modern-full-css" href="/assets/css/wpforms/wpforms-base.min.css" media="all" />
        <link rel="stylesheet" id="wpforms-pro-modern-full-css" href="/assets/css/wpforms/wpforms-pro-base.min.css" media="all" />
      </head>
      <body className="home wp-singular page-template page-template-template-home page-template-template-home-php page page-id-8 wp-custom-logo wp-theme-columbus-travel">
        {children}
        <CookieConsent />

        <Script src="/assets/js/jquery-3.7.1.min.js" strategy="beforeInteractive" />
        <Script src="/assets/js/swiper-bundle.min.js" strategy="afterInteractive" />
        <Script src="/assets/js/bootstrap.bundle.min.js" strategy="afterInteractive" />
        <Script src="/assets/js/jquery.magnific-popup.min.js" strategy="afterInteractive" />
        <Script src="/assets/js/lenis.min.js" strategy="afterInteractive" />
        <Script src="/assets/js/gsap.min.js" strategy="afterInteractive" />
        <Script src="/assets/js/ScrollTrigger.min.js" strategy="afterInteractive" />
        <Script src="/assets/js/ScrollToPlugin.min.js" strategy="afterInteractive" />
        <Script src="/assets/js/SplitText.min.js" strategy="afterInteractive" />
        <Script src="/assets/js/CSSRulePlugin.min.js" strategy="afterInteractive" />
        <Script src="/assets/js/DrawSVGPlugin.min.js" strategy="afterInteractive" />
        <Script src="/assets/js/map/core.js" strategy="afterInteractive" />
        <Script src="/assets/js/map/animated.js" strategy="afterInteractive" />
        <Script src="/assets/js/map/maps.js" strategy="afterInteractive" />
        <Script src="/assets/js/map/worldLow.js" strategy="afterInteractive" />
      </body>
    </html>
  );
}
