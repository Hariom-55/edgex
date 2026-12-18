import Icon from '../Icon';

export default function MessageBubble({
  message,
  onQuickReply,
  onNavigateRoute,
  onNavigateHome,
}) {
  const isUser = message.sender === 'user';

  const handleLinkClick = (event, link) => {
    if (link.href) return; // normal mailto: / external link
    event.preventDefault();
    if (link.route?.startsWith('#')) {
      if (onNavigateHome) onNavigateHome(link.route);
    } else if (link.route && onNavigateRoute) {
      onNavigateRoute(link.route);
    }
  };

  if (isUser) {
    return (
      <div className="flex flex-col items-end">
        <div className="max-w-[85%] bg-navy text-white rounded-2xl rounded-tr-sm px-4 py-2.5 text-sm leading-relaxed shadow-sm">
          <p className="whitespace-pre-line">{message.text}</p>
        </div>
        <span className="text-[10px] text-charcoal opacity-45 mt-1 pr-1">
          {message.timestamp}
        </span>
      </div>
    );
  }

  return (
    <div className="flex items-start gap-2.5">
      <div
        className="w-7 h-7 rounded-full bg-navy text-gold flex items-center justify-center flex-shrink-0 text-[11px] font-bold font-heading mt-0.5"
        aria-hidden="true"
      >
        E
      </div>

      <div className="flex-1 min-w-0 space-y-2">
        <div className="max-w-[92%] bg-white text-charcoal border border-gray-100 rounded-2xl rounded-tl-sm px-4 py-3 text-sm leading-relaxed shadow-sm">
          <p className="whitespace-pre-line">{message.text}</p>

          {/* Interactive Course Explorer Cards */}
          {message.courseCards && message.courseCards.length > 0 && (
            <div className="mt-3 space-y-2">
              {message.courseCards.map((course) => (
                <div
                  key={course.id}
                  className="bg-soft-white rounded-xl p-3 border border-gray-200/80"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <span className="inline-block text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-navy text-gold font-heading mb-1">
                        {course.badge}
                      </span>
                      <h4 className="text-navy font-bold text-xs sm:text-sm font-heading">
                        {course.name}
                      </h4>
                    </div>
                    <button
                      type="button"
                      onClick={() =>
                        onQuickReply({
                          label: course.shortName,
                          action: `select_course:${course.id}`,
                        })
                      }
                      className="px-2.5 py-1 rounded-lg bg-navy text-gold hover:bg-royal hover:text-white text-[11px] font-semibold font-heading border-0 cursor-pointer transition flex-shrink-0"
                    >
                      Details
                    </button>
                  </div>
                  <p className="text-charcoal opacity-70 text-xs mt-1 leading-snug">
                    {course.subtitle}
                  </p>
                </div>
              ))}
            </div>
          )}

          {/* Selected Course Detail Card */}
          {message.courseDetailCard && (
            <div className="mt-3 bg-soft-white rounded-xl p-3.5 border border-gray-200 space-y-2.5">
              <div className="flex items-center justify-between gap-2">
                <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-navy text-gold font-heading">
                  {message.courseDetailCard.badge}
                </span>
                <a
                  href={message.courseDetailCard.route}
                  onClick={(e) =>
                    handleLinkClick(e, { route: message.courseDetailCard.route })
                  }
                  className="inline-flex items-center gap-1 text-[11px] font-semibold text-royal hover:text-navy no-underline font-heading"
                >
                  <span>Full Page</span>
                  <Icon name="externalLink" size={11} />
                </a>
              </div>

              <p className="text-charcoal opacity-85 text-xs leading-relaxed">
                {message.courseDetailCard.shortDescription}
              </p>

              {message.courseDetailCard.hasLevels &&
                message.courseDetailCard.levels?.length > 0 && (
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-wider text-royal mb-1 font-heading">
                      Levels / Stages
                    </p>
                    <div className="flex flex-wrap gap-1">
                      {message.courseDetailCard.levels.map((lvl) => (
                        <span
                          key={lvl}
                          className="text-[11px] bg-white text-navy px-2 py-0.5 rounded-md border border-gray-200 font-medium"
                        >
                          {lvl}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

              <p className="text-[11px] text-charcoal opacity-75 leading-relaxed">
                <strong className="text-navy">Format:</strong>{' '}
                {message.courseDetailCard.learningFormat}
              </p>
            </div>
          )}

          {/* Enquiry Review Summary Card */}
          {message.enquirySummary && (
            <div className="mt-3 bg-soft-white rounded-xl p-3.5 border border-gray-200 space-y-1.5 text-xs">
              {[
                ['Name', message.enquirySummary.fullName],
                ['Mobile', message.enquirySummary.mobile],
                ['Email', message.enquirySummary.email],
                ['Course', message.enquirySummary.course],
                ['Qualification', message.enquirySummary.qualification],
                ['Message', message.enquirySummary.message || 'None provided'],
              ].map(([label, val]) => (
                <div
                  key={label}
                  className="flex justify-between gap-3 py-1 border-b border-gray-200/70 last:border-b-0 last:pb-0"
                >
                  <span className="text-royal font-semibold flex-shrink-0">{label}</span>
                  <span className="text-navy font-medium text-right break-all">{val}</span>
                </div>
              ))}
            </div>
          )}

          {/* Navigation / Handoff Links */}
          {message.externalLinks && message.externalLinks.length > 0 && (
            <div className="mt-3 flex flex-wrap gap-2">
              {message.externalLinks.map((link) => (
                <a
                  key={`${link.label}-${link.route || link.href}`}
                  href={link.href || link.route}
                  onClick={(e) => handleLinkClick(e, link)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-soft-white hover:bg-navy text-navy hover:text-gold text-xs font-semibold font-heading border border-gray-200 transition no-underline"
                >
                  <span>{link.label}</span>
                  <Icon name="arrowRight" size={12} />
                </a>
              ))}
            </div>
          )}
        </div>

        <span className="block text-[10px] text-charcoal opacity-45 pl-1">
          {message.timestamp}
        </span>
      </div>
    </div>
  );
}
