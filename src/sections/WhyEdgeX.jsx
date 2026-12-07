import Icon from '../components/Icon';
import Reveal from '../components/Reveal';
import { WHY_EDGEX_HIGHLIGHTS, WHY_EDGEX_ITEMS } from '../data/siteContent';

export default function WhyEdgeX() {
  return (
    <section className="bg-soft-white py-20 md:py-28 px-6 md:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <Reveal>
            <div className="flex items-center gap-3 mb-3">
              <div className="gold-line" />
              <span className="section-label text-royal">The EdgeX Difference</span>
            </div>

            <h2 className="text-navy text-3xl md:text-4xl font-extrabold mb-3 leading-tight font-heading">
              Why Students Choose
              <br />
              <span className="text-royal">EdgeX Learning</span>
            </h2>

            <p className="text-charcoal opacity-55 mb-10 text-sm md:text-base leading-relaxed">
              We don&apos;t just prepare for exams. We build professionals with deep conceptual
              understanding and the confidence to excel.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {WHY_EDGEX_ITEMS.map((item) => (
                <div key={item.id} className="flex items-start gap-4">
                  <div className="w-11 h-11 rounded-xl bg-navy flex-shrink-0 flex items-center justify-center">
                    <Icon name={item.icon} size={20} className="text-gold" strokeWidth={1.9} />
                  </div>
                  <div>
                    <p className="text-navy font-bold text-sm mb-1 font-heading">{item.title}</p>
                    <p className="text-charcoal opacity-50 text-xs leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </Reveal>

          {/* Right visual panel */}
          <Reveal className="flex justify-center" style={{ transitionDelay: '0.15s' }}>
            <div className="bg-navy rounded-3xl p-7 md:p-8 w-full max-w-sm relative overflow-hidden pattern-dots">
              <div
                style={{
                  position: 'absolute',
                  top: '-40px',
                  right: '-40px',
                  width: '160px',
                  height: '160px',
                  borderRadius: '50%',
                  background: 'rgba(60,80,125,0.12)',
                }}
                aria-hidden="true"
              />
              <div
                style={{
                  position: 'absolute',
                  bottom: '-30px',
                  left: '-30px',
                  width: '120px',
                  height: '120px',
                  borderRadius: '50%',
                  background: 'rgba(224,197,143,0.06)',
                }}
                aria-hidden="true"
              />

              <div className="relative z-10 space-y-5">
                {WHY_EDGEX_HIGHLIGHTS.map((card) => (
                  <div
                    key={card.title}
                    className="rounded-xl p-5"
                    style={
                      card.highlighted
                        ? {
                            background: 'rgba(224,197,143,0.08)',
                            border: '1px solid rgba(224,197,143,0.15)',
                          }
                        : {
                            background: 'rgba(255,255,255,0.04)',
                            border: '1px solid rgba(255,255,255,0.08)',
                          }
                    }
                  >
                    {card.highlighted ? (
                      <>
                        <p className="text-white font-bold text-sm mb-1 font-heading inline-flex items-center gap-1.5">
                          {card.hasCapIcon && (
                            <Icon name="graduationCap" size={15} className="text-gold" />
                          )}
                          {card.title}
                        </p>
                        <p className="text-blue-200 opacity-45 text-xs">{card.subtitle}</p>
                      </>
                    ) : (
                      <>
                        <p className="text-gold font-extrabold text-2xl md:text-3xl mb-1 font-heading">
                          {card.title}
                        </p>
                        <p className="text-blue-200 opacity-45 text-sm">{card.subtitle}</p>
                      </>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
