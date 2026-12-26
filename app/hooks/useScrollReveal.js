'use client';

import { useEffect } from 'react';

/**
 * Attaches a single shared IntersectionObserver to animate `[data-reveal]`
 * elements once as they enter the viewport using GPU-composited CSS.
 */
export function useScrollReveal() {
  useEffect(() => {
    const elements = Array.from(document.querySelectorAll('[data-reveal]'));
    if (elements.length === 0) return;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion || typeof IntersectionObserver === 'undefined') {
      elements.forEach((el) => el.classList.add('is-revealed'));
      return;
    }

    const viewportCutoff = window.innerHeight * 0.96;
    const pending = [];

    // Pre-reveal elements already inside or above the viewport before enabling
    // hidden initial state, preventing any mount flicker on refresh or deep links.
    for (const el of elements) {
      const rect = el.getBoundingClientRect();
      if (rect.top < viewportCutoff) {
        el.classList.add('is-revealed');
      } else {
        pending.push(el);
      }
    }

    document.documentElement.classList.add('reveal-enabled');

    if (pending.length === 0) {
      return () => {
        document.documentElement.classList.remove('reveal-enabled');
      };
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting || entry.boundingClientRect.top < 0) {
            entry.target.classList.add('is-revealed');
            observer.unobserve(entry.target);
          }
        }
      },
      {
        root: null,
        rootMargin: '0px 0px -32px 0px',
        threshold: 0.04,
      }
    );

    for (const el of pending) {
      observer.observe(el);
    }

    return () => {
      observer.disconnect();
      document.documentElement.classList.remove('reveal-enabled');
    };
  }, []);
}
