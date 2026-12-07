import { useEffect, useState } from 'react';

/**
 * Tracks whether the window has scrolled past the specified threshold.
 * @param {number} threshold - Scroll offset in pixels before navbar transitions.
 * @returns {boolean} True when window.scrollY > threshold.
 */
export function useNavbarScroll(threshold = 60) {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > threshold);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [threshold]);

  return isScrolled;
}
