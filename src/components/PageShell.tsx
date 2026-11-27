'use client';

import React, { useEffect } from 'react';
import { ensureLenis, runCommonAnimations, runHomeAnimations, waitForGlobals } from '@/lib/animations';

interface PageShellProps {
  wrapperId?: string;
  bodyClass: string;
  isHome?: boolean;
  onReady?: () => (() => void) | void;
  children: React.ReactNode;
}

export default function PageShell({
  wrapperId = 'content',
  bodyClass,
  isHome = false,
  onReady,
  children,
}: PageShellProps) {
  useEffect(() => {
    document.body.className = bodyClass;
  }, [bodyClass]);

  useEffect(() => {
    let cleanupHome: (() => void) | void;
    let cleanupCommon: (() => void) | void;
    let cleanupExtra: (() => void) | void;

    const required = ['gsap', 'ScrollTrigger', 'SplitText', 'Lenis'];
    const cancelWait = waitForGlobals(required, () => {
      const lenis = ensureLenis();
      if (lenis && !window.location.hash) {
        lenis.scrollTo(0, { immediate: true });
      }
      if (isHome) {
        cleanupHome = runHomeAnimations();
      }
      cleanupCommon = runCommonAnimations();
      if (onReady) {
        cleanupExtra = onReady();
      }
    });

    return () => {
      cancelWait();
      if (typeof cleanupExtra === 'function') cleanupExtra();
      if (typeof cleanupCommon === 'function') cleanupCommon();
      if (typeof cleanupHome === 'function') cleanupHome();
      if (window.ScrollTrigger) {
        window.ScrollTrigger.getAll().forEach((st: { kill: () => void }) => st.kill());
      }
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isHome]);

  return (
    <div id={wrapperId} className="body-wrapper position-relative overflow-hidden">
      {children}
    </div>
  );
}
