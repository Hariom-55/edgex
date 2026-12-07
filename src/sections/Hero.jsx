import { Fragment } from 'react';
import { GENERAL_ASSETS } from '../assets';
import Icon from '../components/Icon';
import { HERO_INDICATORS } from '../data/siteContent';
import { scrollToSection } from '../utils/scroll';

export default function Hero() {
  const handleAnchorClick = (event, href) => {
    event.preventDefault();
    scrollToSection(href);
  };

  return (
    <section
      id="hero"
      className="gradient-hero pattern-dots relative overflow-hidden flex items-center"
    >
      {/* Decorative elements */}
      <div
        style={{
          position: 'absolute',
          top: '60px',
          right: '80px',
          width: '380px',
          height: '380px',
          borderRadius: '50%',
          border: '1px solid rgba(255,255,255,0.04)',
        }}
        aria-hidden="true"
      />
      <div
        style={{
          position: 'absolute',
          top: '120px',
          right: '140px',
          width: '260px',
          height: '260px',
          borderRadius: '50%',
          border: '1px solid rgba(255,255,255,0.03)',
        }}
        aria-hidden="true"
      />
      <div
        style={{
          position: 'absolute',
          bottom: '-60px',
          left: '-60px',
          width: '240px',
          height: '240px',
          borderRadius: '50%',
          background: 'rgba(224,197,143,0.04)',
        }}
        aria-hidden="true"
      />
      <div
        style={{
          position: 'absolute',
          bottom: 0,
          right: 0,
          width: '50%',
          height: '100%',
          background: 'linear-gradient(to left, rgba(60,80,125,0.06), transparent)',
          pointerEvents: 'none',
        }}
        aria-hidden="true"
      />

      <div className="max-w-7xl mx-auto px-6 md:px-8 w-full pt-32 pb-20 md:pt-24 md:pb-24 relative z-10">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-16">
          {/* Left content */}
          <div className="flex-1 relative z-10 text-center lg:text-left">
            <div className="flex items-center gap-3 mb-6 justify-center lg:justify-start">
              <div className="gold-line-sm" />
              <span className="section-label text-gold" style={{ letterSpacing: '2px' }}>
                Mumbai&apos;s Premier Coaching Institute
              </span>
            </div>

            <h1 className="text-white text-4xl md:text-5xl lg:text-6xl font-extrabold leading-tight mb-6 font-heading">
              Transform Your
              <br />
              <span className="font-editorial italic" style={{ color: 'var(--gold)' }}>
                Aspirations
              </span>{' '}
              Into
              <br />
              Achievements
            </h1>

            <p className="text-blue-200 text-base md:text-lg leading-relaxed mb-8 opacity-75 max-w-lg mx-auto lg:mx-0">
              Expert-led coaching for CA, ACCA, CFA and Commerce. Small batches, experienced
              faculty, and structured mentorship to build your professional career.
            </p>

            <div className="flex flex-col sm:flex-row items-center gap-3 sm:gap-4 mb-12 justify-center lg:justify-start">
              <a
                href="#courses"
                onClick={(e) => handleAnchorClick(e, '#courses')}
                className="btn-primary w-full sm:w-auto justify-center"
              >
                Explore Courses
                <Icon name="arrowRight" size={16} strokeWidth={2} />
              </a>
              <a
                href="#contact"
                onClick={(e) => handleAnchorClick(e, '#contact')}
                className="btn-outline w-full sm:w-auto justify-center"
              >
                Book a Free Session
              </a>
            </div>

            {/* Trust indicators */}
            <div className="flex items-center gap-6 md:gap-10 justify-center lg:justify-start flex-wrap">
              {HERO_INDICATORS.map((item, index) => (
                <Fragment key={item.title}>
                  {index > 0 && (
                    <div
                      style={{
                        width: '1px',
                        height: '32px',
                        background: 'rgba(255,255,255,0.1)',
                      }}
                      aria-hidden="true"
                    />
                  )}
                  <div className="text-center lg:text-left">
                    <p className="text-gold font-extrabold text-xl md:text-2xl font-heading">
                      {item.title}
                    </p>
                    <p className="text-blue-200 text-xs opacity-40 mt-0.5">{item.subtitle}</p>
                  </div>
                </Fragment>
              ))}
            </div>
          </div>

          {/* Right visual */}
          <div className="hero-visual flex-1 flex justify-center lg:justify-end relative hidden lg:flex">
            <div className="relative">
              <div
                className="img-placeholder-dark rounded-3xl overflow-hidden"
                style={{ width: '400px', height: '380px' }}
              >
                <img
                  src={GENERAL_ASSETS.heroCampusScene}
                  alt="EdgeX Learning Campus and Classroom Scene placeholder"
                  className="w-full h-full object-contain block"
                  style={{ objectFit: 'contain' }}
                />
              </div>

              {/* Floating: Small Batches */}
              <div
                style={{
                  position: 'absolute',
                  bottom: '-24px',
                  left: '-36px',
                  background: '#ffffff',
                  borderRadius: '16px',
                  padding: '18px 24px',
                  boxShadow: '0 12px 32px rgba(0,0,0,0.12)',
                  zIndex: 5,
                }}
              >
                <p className="text-navy font-bold text-base font-heading">Small Batches</p>
                <p className="text-charcoal opacity-45 text-xs mt-0.5">
                  Personalised attention guaranteed
                </p>
              </div>

              {/* Floating: Location */}
              <div
                style={{
                  position: 'absolute',
                  top: '-16px',
                  right: '-24px',
                  background: 'var(--gold)',
                  borderRadius: '14px',
                  padding: '14px 20px',
                  boxShadow: '0 8px 24px rgba(224,197,143,0.3)',
                  zIndex: 5,
                }}
              >
                <p className="text-navy font-bold text-sm font-heading inline-flex items-center gap-1.5">
                  <Icon name="location" size={15} strokeWidth={2.2} />
                  Borivali &amp; Andheri
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
