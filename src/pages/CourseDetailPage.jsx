import { useState } from 'react';
import { GENERAL_ASSETS } from '../assets';
import CoursePathwayTimeline from '../components/CoursePathwayTimeline';
import Icon from '../components/Icon';
import Reveal from '../components/Reveal';
import { ABOUT_COUNSELLING_CTA } from '../data/aboutPageData';
import { scrollToSection } from '../utils/scroll';

export default function CourseDetailPage({ course, onEnquire }) {
  const [brochureNotice, setBrochureNotice] = useState(false);

  const handleQuickLinkClick = (event, href) => {
    event.preventDefault();
    scrollToSection(href, { block: 'start' });
  };

  return (
    <>
      {/* 1. Course Hero Banner */}
      <section
        id="hero"
        className="gradient-hero pattern-dots relative overflow-hidden flex items-center"
        style={{ minHeight: '72vh' }}
      >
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

        <div className="max-w-7xl mx-auto px-6 md:px-8 w-full pt-36 pb-20 md:pt-40 md:pb-24 relative z-10">
          <div className="max-w-3xl">
            <div className="flex items-center gap-3 mb-5">
              <div className="gold-line-sm" />
              <span className="section-label text-gold" style={{ letterSpacing: '2.5px' }}>
                {course.badge}
              </span>
            </div>

            <h1 className="text-white text-3xl sm:text-4xl md:text-5xl font-extrabold leading-tight mb-5 font-heading">
              {course.hero.titleLine1}
              <br />
              <span className="font-editorial italic" style={{ color: 'var(--gold)' }}>
                {course.hero.titleHighlight}
              </span>
            </h1>

            <p className="text-blue-100 text-lg md:text-xl font-semibold mb-2 font-heading">
              {course.hero.lead}
            </p>
            <p className="text-blue-200 text-base md:text-lg leading-relaxed opacity-75 max-w-2xl">
              {course.hero.subtitle}
            </p>
          </div>
        </div>
      </section>

      {/* 2. Main Two-Column Course Content */}
      <section className="bg-soft-white py-16 md:py-24 px-6 md:px-8">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left Column */}
          <div className="lg:col-span-8 space-y-8">
            {/* At a Glance + The Programme */}
            <Reveal>
              <div className="bg-white rounded-2xl p-6 md:p-8 border border-gray-100 shadow-sm">
                <p className="section-label text-royal mb-4">At a Glance</p>
                <div className="grid grid-cols-2 sm:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-gray-100 pb-6 mb-6 border-b border-gray-100">
                  {course.atAGlance.map((item) => (
                    <div key={item} className="py-3 sm:py-1 sm:px-4 first:sm:pl-0 last:sm:pr-0">
                      <p className="text-navy font-semibold text-sm font-heading leading-snug">
                        {item}
                      </p>
                    </div>
                  ))}
                </div>

                <div className="flex items-center gap-3 mb-2">
                  <div className="gold-line-sm" />
                  <span className="section-label text-royal">{course.programme.eyebrow}</span>
                </div>
                <h2 className="text-navy text-2xl md:text-3xl font-extrabold mb-3 font-heading">
                  {course.programme.heading}
                </h2>
                <p className="text-charcoal opacity-70 text-sm md:text-base leading-relaxed">
                  {course.programme.description}
                </p>
              </div>
            </Reveal>

            {/* Course Overview Tab + Timeline + Highlights + Outcomes */}
            <Reveal>
              <div
                id="course-overview"
                className="bg-white rounded-2xl p-6 md:p-8 border border-gray-100 shadow-sm space-y-8 scroll-mt-24"
              >
                {/* Tab Header */}
                <div className="border-b border-gray-100">
                  <span
                    className="inline-block pb-3 text-sm font-bold text-navy font-heading border-b-2"
                    style={{ borderColor: 'var(--gold)' }}
                  >
                    Course Overview
                  </span>
                </div>

                {/* Pathway Timeline */}
                <CoursePathwayTimeline timeline={course.timeline} />

                {/* Highlights 2x2 Grid */}
                <div>
                  <h2 className="text-navy text-xl md:text-2xl font-extrabold mb-5 font-heading">
                    {course.highlightsHeading}
                  </h2>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {course.highlights.map((item) => (
                      <div
                        key={item}
                        className="bg-soft-white rounded-xl p-5 border border-gray-100 flex items-start gap-3"
                      >
                        <span className="w-7 h-7 rounded-full bg-navy text-gold flex-shrink-0 flex items-center justify-center mt-0.5">
                          <Icon name="check" size={14} strokeWidth={2.4} />
                        </span>
                        <p className="text-charcoal text-sm leading-relaxed font-medium">{item}</p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Outcomes / Why Section */}
                <div id="course-outcomes" className="scroll-mt-24">
                  <h2 className="text-navy text-xl md:text-2xl font-extrabold mb-5 font-heading">
                    {course.outcomesHeading}
                  </h2>
                  <div className="bg-soft-white rounded-xl p-6 border border-gray-100">
                    <ul className="space-y-3">
                      {course.outcomes.map((point) => (
                        <li key={point} className="flex items-center gap-3 text-sm text-navy font-medium">
                          <span className="w-6 h-6 rounded-full bg-gold/25 text-navy flex-shrink-0 flex items-center justify-center">
                            <Icon name="check" size={13} strokeWidth={2.5} />
                          </span>
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>

          {/* Right Sidebar */}
          <aside className="lg:col-span-4 space-y-6 lg:sticky lg:top-24">
            <Reveal>
              <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
                {/* Sidebar Visual Placeholder */}
                <div className="bg-navy aspect-[4/3] w-full overflow-hidden border-b border-gray-100">
                  <img
                    src={GENERAL_ASSETS.heroCampusScene}
                    alt="EdgeX Learning faculty and classroom visual placeholder"
                    className="w-full h-full object-contain block"
                    style={{ objectFit: 'contain' }}
                  />
                </div>

                <div className="p-6 space-y-5">
                  {/* CTAs */}
                  <div className="space-y-3">
                    <button
                      type="button"
                      onClick={() => onEnquire(course.contactCourseValue)}
                      className="w-full btn-gold justify-center"
                    >
                      <span>Enquire Now</span>
                      <Icon name="arrowRight" size={15} strokeWidth={2.2} />
                    </button>

                    <button
                      type="button"
                      onClick={() => setBrochureNotice((prev) => !prev)}
                      className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl border border-gray-200 bg-soft-white text-navy hover:border-royal hover:text-royal text-sm font-semibold font-heading transition cursor-pointer"
                    >
                      <Icon name="download" size={15} strokeWidth={2} />
                      <span>Download Brochure</span>
                    </button>

                    {brochureNotice && (
                      <div className="rounded-xl p-3.5 bg-soft-white border border-gray-200 text-xs text-charcoal leading-relaxed">
                        Brochure requests are shared via our academic counsellors.{' '}
                        <button
                          type="button"
                          onClick={() => onEnquire(course.contactCourseValue)}
                          className="text-royal font-semibold underline bg-transparent border-0 p-0 cursor-pointer"
                        >
                          Request brochure in Contact →
                        </button>
                      </div>
                    )}
                  </div>

                  {/* Course Includes */}
                  <div className="pt-4 border-t border-gray-100">
                    <h2 className="section-label text-navy mb-4">This Course Includes</h2>
                    <ul className="space-y-3">
                      {course.includes.map((inc) => (
                        <li
                          key={inc.label}
                          className="flex items-center gap-3 text-sm text-charcoal opacity-80"
                        >
                          <Icon name={inc.icon} size={16} className="text-royal flex-shrink-0" />
                          <span>{inc.label}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </Reveal>

            {/* Optional Quick Links Card */}
            {course.quickLinks && course.quickLinks.length > 0 && (
              <Reveal>
                <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
                  <h2 className="section-label text-navy mb-4">Quick Links</h2>
                  <ul className="space-y-2.5">
                    {course.quickLinks.map((qLink) => (
                      <li key={qLink.label}>
                        <a
                          href={qLink.href}
                          onClick={(e) => handleQuickLinkClick(e, qLink.href)}
                          className="inline-flex items-center gap-2 text-sm font-medium text-royal hover:text-navy no-underline transition"
                        >
                          <Icon name="arrowRight" size={14} />
                          <span>{qLink.label}</span>
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            )}
          </aside>
        </div>
      </section>

      {/* 3. Counselling CTA Banner (sand-alt blends seamlessly into Footer) */}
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
                onClick={() => onEnquire(course.contactCourseValue)}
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
