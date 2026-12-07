import Icon from './Icon';

export default function TestimonialCard({ testimonial }) {
  const { quote, author, course, avatar, avatarAlt, isDark } = testimonial;

  return (
    <article
      className={`${
        isDark
          ? 'bg-navy rounded-2xl p-7 relative pattern-dots w-full md:w-auto'
          : 'bg-soft-white rounded-2xl p-7 relative border border-gray-100 w-full md:w-auto'
      }`}
    >
      <div
        className="text-gold text-5xl font-editorial leading-none mb-3"
        style={{ lineHeight: 0.8 }}
        aria-hidden="true"
      >
        &ldquo;
      </div>

      <p
        className={`${
          isDark ? 'text-blue-200 opacity-65' : 'text-charcoal opacity-70'
        } text-sm leading-relaxed mb-6`}
      >
        {quote}
      </p>

      <div className="flex items-center gap-3">
        <div
          className="rounded-full overflow-hidden flex-shrink-0"
          style={{ width: '40px', height: '40px' }}
        >
          <img
            src={avatar}
            alt={avatarAlt}
            className="w-full h-full object-contain block"
            style={{ objectFit: 'contain' }}
          />
        </div>
        <div>
          <p className={`${isDark ? 'text-white' : 'text-navy'} font-bold text-sm font-heading`}>
            {author}
          </p>
          <p
            className={`${
              isDark ? 'text-blue-200 opacity-35' : 'text-charcoal opacity-35'
            } text-xs`}
          >
            {course}
          </p>
        </div>
      </div>

      <div
        className="absolute top-7 right-7 flex items-center gap-0.5 text-gold"
        aria-label="5 out of 5 stars"
      >
        {[0, 1, 2, 3, 4].map((starIndex) => (
          <Icon key={starIndex} name="star" size={12} filled />
        ))}
      </div>
    </article>
  );
}
