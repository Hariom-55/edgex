import Icon from './Icon';

/**
 * EdgeX-themed interactive pathway timeline representing each programme's
 * progression milestones in crisp, responsive vector/HTML layout.
 */
export default function CoursePathwayTimeline({ timeline }) {
  return (
    <div
      id="course-timeline"
      className="bg-navy rounded-2xl p-6 md:p-8 pattern-dots relative overflow-hidden border border-gold/20 scroll-mt-24"
    >
      <div
        style={{
          position: 'absolute',
          top: '-48px',
          right: '-48px',
          width: '180px',
          height: '180px',
          borderRadius: '50%',
          background: 'rgba(224,197,143,0.06)',
        }}
        aria-hidden="true"
      />

      <div className="relative z-10">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-5 mb-6 border-b border-white/10">
          <div>
            <p className="text-gold text-xs font-semibold uppercase tracking-widest mb-1">
              Pathway Timeline
            </p>
            <h3 className="text-white text-xl md:text-2xl font-extrabold font-heading">
              {timeline.title}
            </h3>
            <p className="text-blue-200 opacity-65 text-xs mt-1">{timeline.subtitle}</p>
          </div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-gold/15 text-gold text-xs font-semibold self-start">
            <Icon name="calendar" size={14} />
            <span>Structured Route</span>
          </div>
        </div>

        <ol className="space-y-4">
          {timeline.milestones.map((step, index) => {
            const isFinal = step.type === 'milestone';
            const isBranch = step.type === 'branch';

            return (
              <li
                key={`${step.period}-${step.title}`}
                className="relative flex items-start gap-4"
              >
                {/* Connector line */}
                {index < timeline.milestones.length - 1 && (
                  <span
                    className="absolute left-[15px] top-8 bottom-[-16px] w-px bg-gold/25"
                    aria-hidden="true"
                  />
                )}

                {/* Node marker */}
                <span
                  className={`w-8 h-8 rounded-full flex-shrink-0 flex items-center justify-center text-xs font-bold font-heading z-10 ${
                    isFinal
                      ? 'bg-gold text-navy shadow-sm'
                      : isBranch
                        ? 'bg-royal text-white border border-gold/30'
                        : 'bg-charcoal text-gold border border-gold/40'
                  }`}
                >
                  {isFinal ? <Icon name="award" size={15} strokeWidth={2.2} /> : index + 1}
                </span>

                {/* Step card */}
                <div
                  className={`flex-1 rounded-xl px-4 py-3 border ${
                    isFinal
                      ? 'border-gold/35 bg-gold/10'
                      : isBranch
                        ? 'border-white/10 bg-white/[0.03]'
                        : 'border-white/10 bg-white/[0.06]'
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <p className="text-white font-bold text-sm font-heading">{step.title}</p>
                    <span
                      className={`text-[11px] font-semibold px-2.5 py-0.5 rounded-full ${
                        isFinal
                          ? 'bg-gold text-navy'
                          : isBranch
                            ? 'bg-royal/80 text-blue-100'
                            : 'bg-white/10 text-gold'
                      }`}
                    >
                      {step.period}
                    </span>
                  </div>

                  {step.notes && step.notes.length > 0 && (
                    <ul className="mt-1.5 space-y-1">
                      {step.notes.map((note) => (
                        <li
                          key={note}
                          className="text-blue-200 opacity-75 text-xs flex items-start gap-1.5"
                        >
                          <span className="text-gold mt-0.5" aria-hidden="true">
                            •
                          </span>
                          <span>{note}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </div>
  );
}
