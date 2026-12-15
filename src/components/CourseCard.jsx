import Icon from './Icon';

export default function CourseCard({ course, onSelectCourse }) {
  const handleSelect = (event) => {
    if (onSelectCourse && course.route) {
      event.preventDefault();
      onSelectCourse(course.route);
    }
  };

  return (
    <article
      id={`course-${course.id}`}
      className="bg-soft-white rounded-2xl overflow-hidden border border-gray-100 card-lift flex flex-col scroll-mt-24"
    >
      <div
        className={`${course.headerClass} p-6 relative overflow-hidden`}
        style={{ minHeight: '140px' }}
      >
        <div
          style={{
            position: 'absolute',
            top: '-24px',
            right: '-24px',
            width: '88px',
            height: '88px',
            borderRadius: '50%',
            background: course.circleColor,
          }}
          aria-hidden="true"
        />

        <div className="flex items-start justify-between relative z-10">
          <span
            className={`${course.badgeClass} text-xs font-bold px-2.5 py-1 rounded-lg inline-block`}
            style={course.badgeStyle}
          >
            {course.badge}
          </span>
          <img
            src={course.image}
            alt={course.imageAlt}
            className="w-10 h-10 object-contain flex-shrink-0"
            style={{ objectFit: 'contain' }}
          />
        </div>

        <div className="mt-4 relative z-10">
          <p className={`${course.titleClass} font-extrabold font-heading`}>{course.title}</p>
          <p className={`${course.subtitleClass} text-xs mt-1`}>{course.subtitle}</p>
        </div>
      </div>

      <div className="p-6 flex-1 flex flex-col justify-between">
        <div>
          <p className="text-charcoal opacity-65 text-sm mb-4 leading-relaxed">
            {course.description}
          </p>
          <div className="flex flex-wrap gap-2 mb-5">
            {course.levels.map((level) => (
              <span
                key={level}
                className="bg-light-blue text-royal text-xs font-medium px-2.5 py-1 rounded-lg"
              >
                {level}
              </span>
            ))}
          </div>
        </div>

        <a
          href={course.route || '#contact'}
          onClick={handleSelect}
          className="text-royal text-sm font-semibold inline-flex items-center gap-1 no-underline font-heading hover:opacity-80 transition"
        >
          Learn More
          <Icon name="arrowRight" size={14} strokeWidth={2} />
        </a>
      </div>
    </article>
  );
}
