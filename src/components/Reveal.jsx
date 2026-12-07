import { useScrollAnimation } from '../hooks/useScrollAnimation';

/**
 * Scroll-reveal wrapper that fades and translates content upward once
 * when it enters the viewport.
 */
export default function Reveal({ children, className = '', style }) {
  const [ref, isVisible] = useScrollAnimation();

  return (
    <div
      ref={ref}
      className={`animate-on-scroll ${isVisible ? 'visible' : ''} ${className}`.trim()}
      style={style}
    >
      {children}
    </div>
  );
}
