/**
 * Smoothly scrolls to a section or card matching the given hash selector,
 * or to the top of the page when href is "#" or empty.
 * Respects `prefers-reduced-motion` when scrolling.
 */
export function scrollToSection(href, options = {}) {
  const prefersReducedMotion =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const behavior = prefersReducedMotion ? 'auto' : 'smooth';

  if (!href || href === '#') {
    window.scrollTo({ top: 0, behavior });
    return;
  }

  const target = document.querySelector(href);
  if (target) {
    target.scrollIntoView({
      behavior,
      block: options.block || 'start',
      inline: options.inline || 'nearest',
    });
  }
}
