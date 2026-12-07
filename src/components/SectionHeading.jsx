export default function SectionHeading({
  label,
  title,
  editorialText,
  editorialInline = false,
  subtitle,
  align = 'left',
  theme = 'light',
  className = '',
}) {
  const isCentered = align === 'center';
  const isDark = theme === 'dark';

  return (
    <div className={`${isCentered ? 'text-center' : ''} ${className}`.trim()}>
      <div
        className={`flex items-center gap-3 mb-3 ${isCentered ? 'justify-center' : ''}`}
      >
        <div className={isCentered ? 'gold-line-sm' : 'gold-line'} />
        <span
          className={`section-label ${isDark ? 'text-gold' : 'text-royal'}`}
          style={isDark ? { letterSpacing: '2px' } : undefined}
        >
          {label}
        </span>
        {isCentered && <div className="gold-line-sm" />}
      </div>

      <h2
        className={`${isDark ? 'text-white' : 'text-navy'} text-3xl md:text-4xl lg:text-5xl font-extrabold mb-3 leading-tight font-heading`}
      >
        {title}
        {editorialText && (
          <>
            {editorialInline ? ' ' : <br className={isCentered ? '' : 'hidden md:block'} />}
            {!editorialInline && !isCentered && <span className="md:hidden"> </span>}
            <span className={`font-editorial italic ${isDark ? 'text-gold' : 'text-royal'}`}>
              {editorialText}
            </span>
          </>
        )}
      </h2>

      {subtitle && (
        <p
          className={`${
            isDark ? 'text-blue-200 opacity-45' : 'text-charcoal opacity-55'
          } max-w-lg ${isCentered ? 'mx-auto' : ''} text-sm md:text-base`}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}
