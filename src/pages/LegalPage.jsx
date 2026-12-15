import Icon from '../components/Icon';
import Reveal from '../components/Reveal';
import { ABOUT_COUNSELLING_CTA } from '../data/aboutPageData';
import { QUICK_CONTACT } from '../data/siteContent';

export default function LegalPage({ page, onNavigateHome, onNavigateRoute }) {
  const handleTocClick = (event, sectionId) => {
    event.preventDefault();
    const target = document.getElementById(sectionId);
    if (!target) return;
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    target.scrollIntoView({
      behavior: prefersReducedMotion ? 'auto' : 'smooth',
      block: 'start',
    });
  };

  return (
    <>
      {/* 1. Legal Hero Banner */}
      <section
        id="hero"
        className="gradient-hero pattern-dots relative overflow-hidden flex items-center"
        style={{ minHeight: '60vh' }}
      >
        <div
          style={{
            position: 'absolute',
            top: '50px',
            right: '80px',
            width: '340px',
            height: '340px',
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
            width: '220px',
            height: '220px',
            borderRadius: '50%',
            border: '1px solid rgba(224,197,143,0.08)',
          }}
          aria-hidden="true"
        />

        <div className="max-w-7xl mx-auto px-6 md:px-8 pt-28 pb-24 w-full relative z-10">
          {/* Breadcrumb */}
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-2 text-xs text-blue-200 opacity-75 mb-5 font-heading"
          >
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                onNavigateHome('#');
              }}
              className="hover:text-gold transition no-underline text-blue-200"
            >
              Home
            </a>
            <Icon name="chevronRight" size={12} />
            <span className="text-gold">{page.title}</span>
          </nav>

          <div className="flex items-center gap-3 mb-4">
            <div className="gold-line" />
            <span className="section-label text-gold">{page.eyebrow}</span>
          </div>

          <h1 className="text-white text-3xl sm:text-5xl font-extrabold leading-tight font-heading max-w-3xl">
            {page.title}
          </h1>

          <p className="text-blue-200 opacity-80 text-base sm:text-lg leading-relaxed mt-5 max-w-3xl">
            {page.subtitle}
          </p>
        </div>
      </section>

      {/* 2. Policy Content + Sidebar */}
      <section className="bg-soft-white py-14 md:py-20 px-6 md:px-8">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left Sticky Sidebar: Quick Index & Legal Links */}
          <aside className="lg:col-span-4 space-y-6 lg:sticky lg:top-24">
            <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
              <h2 className="section-label text-navy mb-4">Sections</h2>
              <nav aria-label={`${page.title} sections`}>
                <ul className="space-y-2">
                  {page.sections.map((section) => (
                    <li key={section.id}>
                      <a
                        href={`#${section.id}`}
                        onClick={(e) => handleTocClick(e, section.id)}
                        className="flex items-start gap-2.5 text-sm text-charcoal opacity-80 hover:text-royal hover:opacity-100 transition no-underline py-1"
                      >
                        <span className="text-gold font-bold font-heading flex-shrink-0">
                          {section.number}
                        </span>
                        <span className="font-medium leading-snug">{section.title}</span>
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>
            </div>

            <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
              <h2 className="section-label text-navy mb-4">Legal Documents</h2>
              <div className="space-y-2.5">
                <a
                  href="/terms-conditions"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigateRoute('/terms-conditions');
                  }}
                  className={`flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm font-heading font-semibold no-underline transition ${
                    page.route === '/terms-conditions'
                      ? 'bg-soft-white text-royal'
                      : 'text-navy hover:bg-soft-white hover:text-royal'
                  }`}
                >
                  <span>Terms &amp; Conditions</span>
                  <Icon name="arrowRight" size={14} />
                </a>
                <a
                  href="/privacy-policy-3"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigateRoute('/privacy-policy-3');
                  }}
                  className={`flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm font-heading font-semibold no-underline transition ${
                    page.route === '/privacy-policy-3'
                      ? 'bg-soft-white text-royal'
                      : 'text-navy hover:bg-soft-white hover:text-royal'
                  }`}
                >
                  <span>Privacy Policy</span>
                  <Icon name="arrowRight" size={14} />
                </a>
              </div>
            </div>

            <div className="bg-navy rounded-2xl p-6 pattern-dots relative overflow-hidden">
              <p className="section-label text-gold mb-2">Support Desk</p>
              <h3 className="text-white text-lg font-bold font-heading mb-2 leading-snug">
                Need Admission or Policy Assistance?
              </h3>
              <p className="text-blue-200 opacity-70 text-xs leading-relaxed mb-4">
                {QUICK_CONTACT.hours}
              </p>
              <div className="space-y-2 text-xs text-blue-100 mb-5">
                <p className="flex items-center gap-2">
                  <Icon name="mail" size={14} className="text-gold flex-shrink-0" />
                  <span>{QUICK_CONTACT.email}</span>
                </p>
                <p className="flex items-center gap-2">
                  <Icon name="phone" size={14} className="text-gold flex-shrink-0" />
                  <span>{QUICK_CONTACT.phones}</span>
                </p>
              </div>
              <button
                type="button"
                onClick={() => onNavigateHome('#contact')}
                className="w-full btn-gold justify-center"
              >
                <span>Contact Us</span>
                <Icon name="arrowRight" size={15} strokeWidth={2.2} />
              </button>
            </div>
          </aside>

          {/* Right Main Sections Column */}
          <div className="lg:col-span-8 space-y-5 min-w-0">
            {page.sections.map((section) => (
              <Reveal key={section.id}>
                <article
                  id={section.id}
                  className="scroll-mt-28 bg-white rounded-2xl p-6 sm:p-8 border border-gray-100 shadow-sm"
                >
                  <div className="flex items-center gap-3.5 mb-4">
                    <span className="w-9 h-9 rounded-xl bg-navy text-gold font-heading font-bold text-xs flex items-center justify-center flex-shrink-0">
                      {section.number}
                    </span>
                    <h2 className="text-navy text-xl sm:text-2xl font-extrabold font-heading leading-snug">
                      {section.title}
                    </h2>
                  </div>

                  <div className="space-y-3.5 pl-0 sm:pl-12">
                    {section.paragraphs?.map((para, idx) => (
                      <p
                        key={idx}
                        className="text-charcoal opacity-80 text-sm sm:text-base leading-relaxed"
                      >
                        {para}
                      </p>
                    ))}

                    {section.bullets?.length > 0 && (
                      <ul className="space-y-2.5 pt-1">
                        {section.bullets.map((item) => (
                          <li
                            key={item}
                            className="flex items-start gap-3 text-charcoal opacity-85 text-sm sm:text-base leading-relaxed"
                          >
                            <Icon
                              name="checkCircle"
                              size={16}
                              className="text-royal flex-shrink-0 mt-1"
                            />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                </article>
              </Reveal>
            ))}

            {/* Contact Callout Card */}
            <Reveal>
              <div
                className="bg-white rounded-2xl p-6 sm:p-8 border border-gray-100 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-6"
                style={{ borderLeft: '4px solid var(--gold)' }}
              >
                <div>
                  <h2 className="text-navy text-xl sm:text-2xl font-extrabold font-heading leading-snug">
                    {page.contactCallout.heading}
                  </h2>
                  <p className="text-charcoal opacity-80 text-sm sm:text-base mt-2 leading-relaxed">
                    {page.contactCallout.descriptionPrefix}{' '}
                    <a
                      href={`mailto:${page.contactCallout.email}`}
                      className="text-royal font-semibold underline hover:text-navy transition"
                    >
                      {page.contactCallout.email}
                    </a>
                    .
                  </p>
                </div>

                <a
                  href={page.crossLink.route}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigateRoute(page.crossLink.route);
                  }}
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-soft-white text-navy hover:bg-navy hover:text-gold text-xs sm:text-sm font-bold font-heading border border-gray-200 transition no-underline flex-shrink-0"
                >
                  <span>{page.crossLink.label}</span>
                  <Icon name="arrowRight" size={14} strokeWidth={2} />
                </a>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 3. Counselling CTA Banner */}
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
