import { useEffect, useRef, useState } from 'react';

/**
 * Reveals an element once when it enters the viewport via IntersectionObserver.
 * Respects `prefers-reduced-motion` and includes a safety fallback timer so
 * content never remains hidden if IntersectionObserver does not fire.
 *
 * @param {IntersectionObserverInit} [options]
 * @returns {[import('react').RefObject<HTMLDivElement | null>, boolean]}
 */
export function useScrollAnimation(options = {}) {
  const ref = useRef(null);
  const [isVisible, setIsVisible] = useState(() => {
    if (typeof window === 'undefined') return true;
    if (!('IntersectionObserver' in window)) return true;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  const {
    root = null,
    rootMargin = '0px 0px -80px 0px',
    threshold = 0.1,
  } = options;

  useEffect(() => {
    if (isVisible) return undefined;

    const element = ref.current;
    if (!element) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible(true);
            observer.unobserve(entry.target);
          }
        });
      },
      { root, rootMargin, threshold }
    );

    observer.observe(element);

    // Safety fallback so content never stays hidden
    const fallbackTimer = window.setTimeout(() => {
      setIsVisible(true);
    }, 4000);

    return () => {
      observer.disconnect();
      window.clearTimeout(fallbackTimer);
    };
  }, [isVisible, root, rootMargin, threshold]);

  return [ref, isVisible];
}
