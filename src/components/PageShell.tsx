'use client';

import React, { useEffect } from 'react';
import { runCommonAnimations, runHomeAnimations, waitForGlobals } from '@/lib/animations';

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

    const required = ['gsap', 'ScrollTrigger', 'SplitText'];
    const cancelWait = waitForGlobals(required, () => {
      if (!window.location.hash) {
        window.scrollTo(0, 0);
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

  const isRevamp = bodyClass.includes('jl-site');

  return (
    <div id={wrapperId} className={`body-wrapper position-relative ${isRevamp ? '' : 'overflow-hidden'}`}>
      {children}
    </div>
  );
}
