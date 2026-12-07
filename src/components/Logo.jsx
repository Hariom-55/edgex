import { BRAND_ASSETS } from '../assets';

const VARIANT_CLASSES = {
  navbar: 'h-12 md:h-14 w-auto',
  mobile: 'h-12 w-auto',
  footer: 'h-20 md:h-24 w-auto',
};

/**
 * Renders the EdgeX Learning brand logo with transparent background so it blends
 * seamlessly into dark (`tone="light"`) and cream (`tone="dark"`) surfaces,
 * preserving exact aspect ratio via `object-fit: contain`.
 */
export default function Logo({ variant = 'navbar', tone = 'light', className = '' }) {
  const sizeClasses = VARIANT_CLASSES[variant] || VARIANT_CLASSES.navbar;
  const src = tone === 'dark' ? BRAND_ASSETS.logoDark : BRAND_ASSETS.logoLight;

  return (
    <img
      src={src}
      alt="EdgeX Learning — Redefining Excellence"
      className={`${sizeClasses} object-contain block select-none ${className}`.trim()}
      style={{ objectFit: 'contain' }}
    />
  );
}
