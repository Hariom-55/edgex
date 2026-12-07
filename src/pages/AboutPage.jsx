import { useState } from 'react';
import Icon from '../components/Icon';
import Reveal from '../components/Reveal';
import {
  ABOUT_ADVISORS,
  ABOUT_COUNSELLING_CTA,
  ABOUT_EXPERIENCE,
  ABOUT_HERO,
  ABOUT_VISION_MISSION,
  FACULTY_SPOTLIGHT_SLIDES,
} from '../data/aboutPageData';

export default function AboutPage({ onNavigateHome }) {
  const [activeSlide, setActiveSlide] = useState(0);
  const currentSlide = FACULTY_SPOTLIGHT_SLIDES[activeSlide];
  const totalSlides = FACULTY_SPOTLIGHT_SLIDES.length;

  const handlePrevSlide = () => {
    setActiveSlide((prev) => (prev - 1 + totalSlides) % totalSlides);
  };

  const handleNextSlide = () => {
    setActiveSlide((prev) => (prev + 1) % totalSlides);
  };

  const handleSelectAdvisor = (slideIndex) => {
    setActiveSlide(slideIndex);
    const target = document.getElementById('about-faculty-spotlight');
    if (target) {
      const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      target.scrollIntoView({
        behavior: prefersReducedMotion ? 'auto' : 'smooth',
        block: 'center',
      });
    }
  };

  return (
    <>
      {/* 1. About Hero Banner */}
      <section
        id="hero"
        className="gradient-hero pattern-dots relative overflow-hidden flex items-center"
        style={{ minHeight: '78vh' }}
      >
        {/* Subtle decorative circles matching theme */}
        <div
          style={{
            position: 'absolute',
            top: '60px',
            right: '80px',
            width: '360px',
            height: '360px',
            borderRadius: '50%',
            border: '1px solid rgba(255,255,255,0.04)',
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

        <div className="max-w-4xl mx-auto px-6 md:px-8 w-full pt-36 pb-20 md:pt-40 md:pb-24 relative z-10 text-center">
          <div className="flex items-center justify-center gap-3 mb-5">
            <div className="gold-line-sm" />
            <span className="section-label text-gold" style={{ letterSpacing: '2.5px' }}>
              {ABOUT_HERO.eyebrow}
            </span>
            <div className="gold-line-sm" />
          </div>

          <h1 className="text-white text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold leading-tight mb-6 font-heading">
            {ABOUT_HERO.titleStart}
            <br />
            <span className="font-editorial italic" style={{ color: 'var(--gold)' }}>
              {ABOUT_HERO.titleHighlight}
            </span>{' '}
            {ABOUT_HERO.titleEnd}
          </h1>

          <p className="text-blue-200 text-base md:text-lg leading-relaxed opacity-75 max-w-2xl mx-auto">
            {ABOUT_HERO.subtitle}
          </p>
        </div>
      </section>

      {/* 2. Advisor / Faculty Grid (4x2) */}
      <section className="bg-soft-white py-20 md:py-28 px-6 md:px-8">
        <div className="max-w-7xl mx-auto">
          <Reveal className="text-center mb-14">
            <div className="flex items-center justify-center gap-3 mb-3">
              <div className="gold-line-sm" />
              <span className="section-label text-royal">Our Educators</span>
              <div className="gold-line-sm" />
            </div>
            <h2 className="text-navy text-3xl md:text-4xl lg:text-5xl font-extrabold leading-tight font-heading max-w-2xl mx-auto">
              Meet the talented advisors
              <br />
              <span className="font-editorial italic text-royal">from our institute</span>
            </h2>
          </Reveal>

          <Reveal className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {ABOUT_ADVISORS.map((advisor) => (
              <article
                key={advisor.id}
                className="bg-white rounded-2xl border border-gray-100 overflow-hidden card-lift"
              >
                {/* Portrait image placeholder space */}
                <div className="relative bg-navy border-b border-gray-100 aspect-[4/5] w-full">
                  <img
                    src={advisor.image}
                    alt={advisor.imageAlt}
                    className="w-full h-full object-cover block"
                  />
                  <button
                    type="button"
                    onClick={() => handleSelectAdvisor(advisor.slideIndex)}
                    aria-label={`View ${advisor.name} in faculty spotlight`}
                    className="absolute -bottom-5 right-5 w-10 h-10 rounded-full bg-navy text-gold flex items-center justify-center shadow-md hover:bg-royal transition border-2 border-card cursor-pointer z-10"
                  >
                    <Icon name="graduationCap" size={17} strokeWidth={2} />
                  </button>
                </div>

                {/* Advisor info */}
                <div className="p-6 pt-7">
                  <h4 className="text-navy font-bold text-base font-heading">
                    <button
                      type="button"
                      onClick={() => handleSelectAdvisor(advisor.slideIndex)}
                      className="text-left bg-transparent border-0 p-0 cursor-pointer text-navy hover:text-royal transition font-bold font-heading"
                    >
                      {advisor.name}
                    </button>
                  </h4>
                  <p className="text-royal opacity-75 text-xs font-medium mt-1">
                    {advisor.credential}
                  </p>
                </div>
              </article>
            ))}
          </Reveal>
        </div>
      </section>

      {/* 3. Experience & Interactive Faculty Spotlight Carousel */}
      <section id="about-faculty-spotlight" className="bg-white py-20 md:py-28 px-6 md:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left Editorial Text */}
            <Reveal className="lg:col-span-5">
              <div className="flex items-center gap-3 mb-3">
                <div className="gold-line" />
                <span className="section-label text-royal">{ABOUT_EXPERIENCE.eyebrow}</span>
              </div>
              <h2 className="text-navy text-3xl md:text-4xl font-extrabold leading-tight mb-6 font-heading">
                {ABOUT_EXPERIENCE.titleLine1}
                <br />
                <span className="font-editorial italic text-royal">
                  {ABOUT_EXPERIENCE.titleHighlight}
                </span>
              </h2>
              <div className="space-y-4 text-charcoal opacity-70 text-sm md:text-base leading-relaxed">
                {ABOUT_EXPERIENCE.paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </Reveal>

            {/* Right Split Carousel Card */}
            <Reveal className="lg:col-span-7" style={{ transitionDelay: '0.15s' }}>
              <div className="bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden">
                <div className="grid grid-cols-1 md:grid-cols-2">
                  {/* Bio & CTA Half */}
                  <div className="p-7 md:p-8 flex flex-col justify-between">
                    <div>
                      <h3 className="text-navy text-xl md:text-2xl font-bold font-heading">
                        {currentSlide.name}
                      </h3>
                      <p className="text-royal text-xs font-semibold uppercase tracking-wider mt-1.5 mb-5">
                        {currentSlide.role}
                      </p>
                      <div className="space-y-3 text-charcoal opacity-70 text-sm leading-relaxed">
                        {currentSlide.bio.map((line) => (
                          <p key={line}>{line}</p>
                        ))}
                      </div>
                    </div>

                    <div className="mt-7 pt-4 border-t border-gray-100">
                      <button
                        type="button"
                        onClick={() => onNavigateHome('#faculty')}
                        className="inline-flex items-center gap-1.5 text-royal hover:text-navy font-heading font-bold text-xs uppercase tracking-wider bg-transparent border-0 p-0 cursor-pointer transition"
                      >
                        <span>Explore the Faculty</span>
                        <Icon name="arrowRight" size={14} strokeWidth={2.2} />
                      </button>
                    </div>
                  </div>

                  {/* Portrait Image Placeholder + Controls + Caption Overlay */}
                  <div className="bg-navy relative min-h-[340px] md:min-h-[420px] flex flex-col justify-end overflow-hidden">
                    <img
                      src={currentSlide.image}
                      alt={currentSlide.imageAlt}
                      className="absolute inset-0 w-full h-full object-cover block"
                    />
                    {/* Prev / Next Controls */}
                    <button
                      type="button"
                      onClick={handlePrevSlide}
                      aria-label="Previous faculty member"
                      className="absolute left-3 top-1/2 -translate-y-1/2 z-20 w-9 h-9 rounded-full flex items-center justify-center bg-soft-white/90 text-navy hover:bg-gold transition shadow-sm border-0 cursor-pointer"
                    >
                      <Icon name="chevronLeft" size={18} strokeWidth={2.2} />
                    </button>
                    <button
                      type="button"
                      onClick={handleNextSlide}
                      aria-label="Next faculty member"
                      className="absolute right-3 top-1/2 -translate-y-1/2 z-20 w-9 h-9 rounded-full flex items-center justify-center bg-soft-white/90 text-navy hover:bg-gold transition shadow-sm border-0 cursor-pointer"
                    >
                      <Icon name="chevronRight" size={18} strokeWidth={2.2} />
                    </button>

                    {/* Caption Overlay & Pagination Dots */}
                    <div
                      className="relative z-10 p-6 pt-16"
                      style={{
                        background:
                          'linear-gradient(to top, rgba(17, 34, 80, 0.96) 0%, rgba(17, 34, 80, 0.65) 55%, rgba(17, 34, 80, 0) 100%)',
                      }}
                    >
                      <p className="text-white font-bold text-base font-heading">
                        {currentSlide.name}
                      </p>
                      <p className="text-gold text-xs font-medium mt-0.5">
                        {currentSlide.overlaySubtitle}
                      </p>

                      <div
                        className="flex items-center justify-center gap-1.5 mt-4"
                        role="tablist"
                        aria-label="Faculty spotlight slides"
                      >
                        {FACULTY_SPOTLIGHT_SLIDES.map((slide, index) => {
                          const isActive = index === activeSlide;
                          return (
                            <button
                              key={slide.id}
                              type="button"
                              role="tab"
                              aria-selected={isActive}
                              aria-label={`Show ${slide.name}`}
                              onClick={() => setActiveSlide(index)}
                              className={`h-2 rounded-full border-0 cursor-pointer transition-all ${
                                isActive ? 'w-6 bg-gold' : 'w-2 bg-white/30 hover:bg-white/50'
                              }`}
                            />
                          );
                        })}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 4. Vision & Mission Framed Two-Column Grid */}
      <section className="bg-soft-white py-20 md:py-24 px-6 md:px-8">
        <div className="max-w-7xl mx-auto">
          <Reveal>
            <div className="border-t border-b border-gray-200 grid grid-cols-1 md:grid-cols-2 md:divide-x divide-gray-200">
              {ABOUT_VISION_MISSION.map((item) => (
                <div key={item.key} className="py-10 md:py-12 md:px-10 first:md:pl-0 last:md:pr-0">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="gold-line-sm" />
                    <span className="section-label text-royal">{item.label}</span>
                  </div>
                  <h3 className="text-navy text-xl md:text-2xl font-bold leading-snug mb-3 font-heading">
                    {item.title}
                  </h3>
                  <p className="text-charcoal opacity-65 text-sm md:text-base leading-relaxed">
                    {item.body}
                  </p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* 5. Counselling CTA Banner Card (on sand-alt so it blends seamlessly into Footer) */}
      <section className="bg-white py-20 md:py-24 px-6 md:px-8">
        <div className="max-w-7xl mx-auto">
          <Reveal>
            <div
              className="bg-white rounded-2xl p-8 md:p-10 shadow-sm border border-gray-100 flex flex-col md:flex-row items-start md:items-center justify-between gap-6"
              style={{ borderLeft: '4px solid var(--gold)' }}
            >
              <div>
                <h2 className="text-navy text-2xl md:text-3xl font-extrabold font-heading leading-tight">
                  {ABOUT_COUNSELLING_CTA.heading}
                </h2>
                <h4 className="text-royal text-base md:text-lg font-medium mt-2">
                  {ABOUT_COUNSELLING_CTA.subheading}
                </h4>
              </div>

              <button
                type="button"
                onClick={() => onNavigateHome('#contact')}
                className="bg-navy text-white hover:bg-royal font-heading font-semibold text-xs tracking-widest uppercase px-8 py-4 rounded-full border-0 cursor-pointer transition flex-shrink-0"
              >
                {ABOUT_COUNSELLING_CTA.buttonLabel}
              </button>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
