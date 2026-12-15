import { useState } from 'react';
import Icon from '../components/Icon';
import Reveal from '../components/Reveal';
import { ABOUT_COUNSELLING_CTA } from '../data/aboutPageData';
import { BLOG_CATEGORIES, BLOG_POSTS, RECENT_BLOG_POSTS } from '../data/blogPosts';

const INITIAL_COMMENT = {
  name: '',
  email: '',
  comment: '',
};

export default function BlogPostPage({
  post,
  onNavigateRoute,
  onNavigateBlog,
  onNavigateHome,
}) {
  const [openFaqIndex, setOpenFaqIndex] = useState(0);
  const [sidebarSearch, setSidebarSearch] = useState('');
  const [commentForm, setCommentForm] = useState(INITIAL_COMMENT);
  const [commentErrors, setCommentErrors] = useState({});
  const [commentStatus, setCommentStatus] = useState('');

  const currentIndex = BLOG_POSTS.findIndex((item) => item.slug === post.slug);
  const prevPost = currentIndex > 0 ? BLOG_POSTS[currentIndex - 1] : null;
  const nextPost =
    currentIndex >= 0 && currentIndex < BLOG_POSTS.length - 1
      ? BLOG_POSTS[currentIndex + 1]
      : null;

  const handleTocClick = (event, sectionId) => {
    event.preventDefault();
    const el = document.getElementById(sectionId);
    if (!el) return;
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    el.scrollIntoView({
      behavior: prefersReducedMotion ? 'auto' : 'smooth',
      block: 'start',
    });
  };

  const handleSidebarSearchSubmit = (event) => {
    event.preventDefault();
    onNavigateBlog({ query: sidebarSearch.trim(), category: 'All' });
  };

  const handleCommentChange = (event) => {
    const { name, value } = event.target;
    setCommentForm((prev) => ({ ...prev, [name]: value }));
    if (commentErrors[name]) {
      setCommentErrors((prev) => ({ ...prev, [name]: '' }));
    }
    if (commentStatus) setCommentStatus('');
  };

  const handleCommentSubmit = (event) => {
    event.preventDefault();
    const errors = {};
    if (!commentForm.name.trim()) {
      errors.name = 'Please enter your name.';
    }
    if (!commentForm.email.trim()) {
      errors.email = 'Please enter your email address.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(commentForm.email.trim())) {
      errors.email = 'Please enter a valid email address.';
    }
    if (!commentForm.comment.trim() || commentForm.comment.trim().length < 5) {
      errors.comment = 'Please write a brief comment (at least 5 characters).';
    }

    if (Object.keys(errors).length > 0) {
      setCommentErrors(errors);
      setCommentStatus('');
      return;
    }

    setCommentErrors({});
    setCommentStatus(
      'Demo preview only: your comment passed validation locally. Connect a backend API endpoint to store and publish comments.'
    );
    setCommentForm(INITIAL_COMMENT);
  };

  return (
    <>
      {/* 1. Article Hero */}
      <section
        id="hero"
        className="gradient-hero pattern-dots relative overflow-hidden flex items-center"
        style={{ minHeight: '62vh' }}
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
            <a
              href="/blog"
              onClick={(e) => {
                e.preventDefault();
                onNavigateBlog({ category: 'All', query: '' });
              }}
              className="hover:text-gold transition no-underline text-blue-200"
            >
              Blog
            </a>
            <Icon name="chevronRight" size={12} />
            <a
              href={
                post.category === 'Uncategorized' ? '/category/uncategorized' : '/category/blog'
              }
              onClick={(e) => {
                e.preventDefault();
                onNavigateBlog({ category: post.category, query: '' });
              }}
              className="text-gold hover:underline no-underline"
            >
              {post.category}
            </a>
          </nav>

          {/* Badges */}
          <div className="flex flex-wrap items-center gap-2.5 mb-4">
            <span className="bg-gold text-navy text-xs font-bold px-3 py-1 rounded-lg font-heading">
              {post.category}
            </span>
            <span className="bg-white/10 text-blue-100 text-xs font-medium px-3 py-1 rounded-lg border border-white/15">
              {post.topic}
            </span>
          </div>

          <h1 className="text-white text-2xl sm:text-4xl lg:text-5xl font-extrabold leading-tight font-heading max-w-4xl">
            {post.title}
          </h1>

          {/* Meta Info */}
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs sm:text-sm text-blue-200 opacity-80 mt-6">
            <span className="inline-flex items-center gap-1.5">
              <Icon name="user" size={14} className="text-gold" />
              <span>{post.author}</span>
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Icon name="calendar" size={14} className="text-gold" />
              <span>{post.date}</span>
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Icon name="clock" size={14} className="text-gold" />
              <span>{post.readTime}</span>
            </span>
            {post.views && (
              <span className="inline-flex items-center gap-1.5">
                <Icon name="eye" size={14} className="text-gold" />
                <span>{post.views}</span>
              </span>
            )}
          </div>
        </div>
      </section>

      {/* 2. Article Body + Sidebar */}
      <section className="bg-soft-white py-14 md:py-20 px-6 md:px-8">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Main Article Column */}
          <article className="lg:col-span-8 space-y-8 min-w-0">
            {/* Banner Image */}
            <div className="rounded-2xl overflow-hidden border border-gray-100 shadow-sm bg-navy aspect-[2/1]">
              <img
                src={post.image}
                alt={post.imageAlt}
                className="w-full h-full object-cover"
              />
            </div>

            {/* Optional Note Banner */}
            {post.note && (
              <div
                className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm flex items-start gap-3"
                style={{ borderLeft: '4px solid var(--gold)' }}
              >
                <Icon name="info" size={18} className="text-royal flex-shrink-0 mt-0.5" />
                <p className="text-charcoal opacity-80 text-xs sm:text-sm leading-relaxed">
                  {post.note}
                </p>
              </div>
            )}

            {/* Intro & Structured Sections */}
            <div className="bg-white rounded-2xl p-6 sm:p-8 md:p-10 border border-gray-100 shadow-sm space-y-9">
              {/* Intro */}
              {post.intro?.length > 0 && (
                <div className="space-y-4 pb-6 border-b border-gray-100">
                  {post.intro.map((para, idx) => (
                    <p
                      key={idx}
                      className="text-navy text-base sm:text-lg leading-relaxed font-medium"
                    >
                      {para}
                    </p>
                  ))}
                </div>
              )}

              {/* Content Sections */}
              {post.sections?.map((sec) => (
                <section
                  key={sec.id || sec.heading}
                  id={sec.id}
                  className="scroll-mt-28 space-y-4"
                >
                  <h2 className="text-navy text-xl sm:text-2xl font-extrabold font-heading leading-snug">
                    {sec.heading}
                  </h2>

                  {sec.paragraphs?.map((para, idx) => (
                    <p key={idx} className="text-charcoal opacity-80 text-sm sm:text-base leading-relaxed">
                      {para}
                    </p>
                  ))}

                  {sec.bullets?.length > 0 && (
                    <ul className="space-y-2.5 pl-1">
                      {sec.bullets.map((item, idx) => (
                        <li
                          key={idx}
                          className="flex items-start gap-3 text-charcoal opacity-85 text-sm sm:text-base leading-relaxed"
                        >
                          <span
                            className="w-2 h-2 rounded-full bg-gold flex-shrink-0 mt-2"
                            aria-hidden="true"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  )}

                  {sec.subsections?.length > 0 && (
                    <div className="space-y-5 pt-2">
                      {sec.subsections.map((sub, idx) => (
                        <div
                          key={idx}
                          className="bg-soft-white rounded-xl p-5 border border-gray-100 space-y-3"
                        >
                          <h3 className="text-navy text-base sm:text-lg font-bold font-heading">
                            {sub.heading}
                          </h3>

                          {sub.paragraphs?.map((subPara, pIdx) => (
                            <p
                              key={pIdx}
                              className="text-charcoal opacity-80 text-sm leading-relaxed"
                            >
                              {subPara}
                            </p>
                          ))}

                          {sub.bullets?.length > 0 && (
                            <ul className="space-y-2">
                              {sub.bullets.map((bullet, bIdx) => (
                                <li
                                  key={bIdx}
                                  className="flex items-start gap-2.5 text-charcoal opacity-85 text-sm leading-relaxed"
                                >
                                  <Icon
                                    name="checkCircle"
                                    size={15}
                                    className="text-royal flex-shrink-0 mt-0.5"
                                  />
                                  <span>{bullet}</span>
                                </li>
                              ))}
                            </ul>
                          )}
                        </div>
                      ))}
                    </div>
                  )}

                  {sec.table && (
                    <div className="overflow-x-auto rounded-xl border border-gray-200 my-2">
                      <table className="w-full text-left border-collapse text-xs sm:text-sm">
                        <thead>
                          <tr className="bg-navy text-white">
                            {sec.table.headers.map((header) => (
                              <th
                                key={header}
                                scope="col"
                                className="px-4 py-3 font-heading font-semibold whitespace-nowrap"
                              >
                                {header}
                              </th>
                            ))}
                          </tr>
                        </thead>
                        <tbody>
                          {sec.table.rows.map((row, rIdx) => (
                            <tr
                              key={rIdx}
                              className={rIdx % 2 === 0 ? 'bg-white' : 'bg-soft-white'}
                            >
                              {row.map((cell, cIdx) => (
                                <td
                                  key={cIdx}
                                  className={`px-4 py-3 border-t border-gray-100 align-top leading-relaxed ${
                                    cIdx === 0
                                      ? 'font-semibold text-navy'
                                      : 'text-charcoal opacity-85'
                                  }`}
                                >
                                  {cell}
                                </td>
                              ))}
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}

                  {sec.closingParagraph && (
                    <p className="text-charcoal opacity-80 text-sm sm:text-base leading-relaxed">
                      {sec.closingParagraph}
                    </p>
                  )}

                  {sec.note && (
                    <div className="bg-soft-white rounded-xl p-4 border-l-4 border-gold text-xs sm:text-sm text-navy leading-relaxed">
                      {sec.note}
                    </div>
                  )}

                  {sec.links?.length > 0 && (
                    <div className="flex flex-wrap gap-2.5 pt-1">
                      {sec.links.map((link) => (
                        <a
                          key={`${link.route}-${link.label}`}
                          href={link.route}
                          onClick={(e) => {
                            e.preventDefault();
                            onNavigateRoute(link.route);
                          }}
                          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-soft-white text-navy hover:bg-navy hover:text-gold text-xs sm:text-sm font-semibold font-heading border border-gray-200 transition no-underline"
                        >
                          <span>{link.label}</span>
                          <Icon name="arrowRight" size={14} strokeWidth={2} />
                        </a>
                      ))}
                    </div>
                  )}
                </section>
              ))}
            </div>

            {/* FAQs Accordion */}
            {post.faqs?.length > 0 && (
              <div className="bg-white rounded-2xl p-6 sm:p-8 border border-gray-100 shadow-sm">
                <div className="flex items-center gap-3 mb-5">
                  <div className="gold-line" />
                  <h2 className="text-navy text-xl sm:text-2xl font-extrabold font-heading">
                    Frequently Asked Questions
                  </h2>
                </div>

                <div className="divide-y divide-gray-100">
                  {post.faqs.map((faq, idx) => {
                    const isOpen = openFaqIndex === idx;
                    const panelId = `blog-faq-panel-${idx}`;
                    return (
                      <div key={idx} className="py-4 first:pt-0 last:pb-0">
                        <button
                          type="button"
                          aria-expanded={isOpen}
                          aria-controls={panelId}
                          onClick={() => setOpenFaqIndex(isOpen ? -1 : idx)}
                          className="w-full flex items-start justify-between gap-4 text-left bg-transparent border-0 p-0 cursor-pointer"
                        >
                          <span className="text-navy font-bold text-sm sm:text-base font-heading leading-snug">
                            {faq.q}
                          </span>
                          <Icon
                            name="chevronDown"
                            size={18}
                            className={`text-royal flex-shrink-0 mt-0.5 transition-transform duration-200 ${
                              isOpen ? 'rotate-180' : ''
                            }`}
                          />
                        </button>
                        {isOpen && (
                          <div
                            id={panelId}
                            className="mt-3 text-charcoal opacity-80 text-sm leading-relaxed pr-6"
                          >
                            {faq.a}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Previous / Next Post Navigation */}
            <nav
              aria-label="Article navigation"
              className="grid grid-cols-1 sm:grid-cols-2 gap-4"
            >
              {prevPost ? (
                <a
                  href={prevPost.route}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigateRoute(prevPost.route);
                  }}
                  className="bg-white rounded-2xl p-5 border border-gray-100 card-lift no-underline flex flex-col justify-between"
                >
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-royal font-heading uppercase tracking-wider mb-2">
                    <Icon name="chevronLeft" size={14} />
                    <span>Previous Article</span>
                  </span>
                  <span className="text-navy font-bold text-sm font-heading leading-snug line-clamp-2">
                    {prevPost.title}
                  </span>
                </a>
              ) : (
                <div className="hidden sm:block" />
              )}

              {nextPost && (
                <a
                  href={nextPost.route}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigateRoute(nextPost.route);
                  }}
                  className="bg-white rounded-2xl p-5 border border-gray-100 card-lift no-underline flex flex-col justify-between sm:text-right sm:items-end"
                >
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-royal font-heading uppercase tracking-wider mb-2">
                    <span>Next Article</span>
                    <Icon name="chevronRight" size={14} />
                  </span>
                  <span className="text-navy font-bold text-sm font-heading leading-snug line-clamp-2">
                    {nextPost.title}
                  </span>
                </a>
              )}
            </nav>

            {/* Leave a Comment (Demo Form) */}
            <div className="bg-white rounded-2xl p-6 sm:p-8 border border-gray-100 shadow-sm">
              <div className="mb-5">
                <span className="section-label text-royal block mb-1">Discussion</span>
                <h2 className="text-navy text-xl font-extrabold font-heading">
                  Leave a Comment
                </h2>
                <p className="text-charcoal opacity-65 text-xs sm:text-sm mt-1">
                  Have a question about this guide? Share a comment below (preview validation
                  active).
                </p>
              </div>

              <form onSubmit={handleCommentSubmit} noValidate className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="comment-name"
                      className="block text-navy text-xs font-semibold mb-1.5 font-heading"
                    >
                      Your Name *
                    </label>
                    <input
                      id="comment-name"
                      name="name"
                      type="text"
                      value={commentForm.name}
                      onChange={handleCommentChange}
                      placeholder="Enter your name"
                      className={`w-full px-4 py-2.5 rounded-xl border text-sm bg-soft-white focus:outline-none transition ${
                        commentErrors.name
                          ? 'border-red-500'
                          : 'border-gray-200 focus:border-royal'
                      }`}
                    />
                    {commentErrors.name && (
                      <p className="text-red-600 text-xs mt-1">{commentErrors.name}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="comment-email"
                      className="block text-navy text-xs font-semibold mb-1.5 font-heading"
                    >
                      Email Address *
                    </label>
                    <input
                      id="comment-email"
                      name="email"
                      type="email"
                      value={commentForm.email}
                      onChange={handleCommentChange}
                      placeholder="you@example.com"
                      className={`w-full px-4 py-2.5 rounded-xl border text-sm bg-soft-white focus:outline-none transition ${
                        commentErrors.email
                          ? 'border-red-500'
                          : 'border-gray-200 focus:border-royal'
                      }`}
                    />
                    {commentErrors.email && (
                      <p className="text-red-600 text-xs mt-1">{commentErrors.email}</p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="comment-body"
                    className="block text-navy text-xs font-semibold mb-1.5 font-heading"
                  >
                    Comment *
                  </label>
                  <textarea
                    id="comment-body"
                    name="comment"
                    rows={4}
                    value={commentForm.comment}
                    onChange={handleCommentChange}
                    placeholder="Write your question or feedback..."
                    className={`w-full px-4 py-2.5 rounded-xl border text-sm bg-soft-white focus:outline-none transition resize-y ${
                      commentErrors.comment
                        ? 'border-red-500'
                        : 'border-gray-200 focus:border-royal'
                    }`}
                  />
                  {commentErrors.comment && (
                    <p className="text-red-600 text-xs mt-1">{commentErrors.comment}</p>
                  )}
                </div>

                {commentStatus && (
                  <div
                    role="status"
                    className="bg-soft-white border-l-4 border-gold rounded-xl p-3.5 text-xs text-navy leading-relaxed"
                  >
                    {commentStatus}
                  </div>
                )}

                <button type="submit" className="btn-gold">
                  <span>Post Comment</span>
                  <Icon name="arrowRight" size={15} strokeWidth={2.2} />
                </button>
              </form>
            </div>
          </article>

          {/* Right Sidebar */}
          <aside className="lg:col-span-4 space-y-6 lg:sticky lg:top-24">
            {/* Table of Contents */}
            {post.sections?.length > 0 && (
              <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
                <h2 className="section-label text-navy mb-4">In This Article</h2>
                <nav aria-label="Article sections">
                  <ul className="space-y-2">
                    {post.sections.map((sec, idx) => (
                      <li key={sec.id || idx}>
                        <a
                          href={`#${sec.id}`}
                          onClick={(e) => handleTocClick(e, sec.id)}
                          className="flex items-start gap-2 text-xs sm:text-sm text-charcoal opacity-75 hover:text-royal hover:opacity-100 transition no-underline leading-snug py-1"
                        >
                          <span className="text-gold font-bold font-heading flex-shrink-0">
                            {String(idx + 1).padStart(2, '0')}
                          </span>
                          <span>{sec.heading}</span>
                        </a>
                      </li>
                    ))}
                  </ul>
                </nav>
              </div>
            )}

            {/* Search Box -> redirects to /blog with query */}
            <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
              <h2 className="section-label text-navy mb-4">Search Blog</h2>
              <form onSubmit={handleSidebarSearchSubmit} className="relative">
                <label htmlFor="post-sidebar-search" className="sr-only">
                  Search blog articles
                </label>
                <input
                  id="post-sidebar-search"
                  type="search"
                  value={sidebarSearch}
                  onChange={(e) => setSidebarSearch(e.target.value)}
                  placeholder="Search CA, CFA, ACCA..."
                  className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-200 text-sm bg-soft-white focus:border-royal focus:outline-none transition"
                />
                <Icon
                  name="search"
                  size={16}
                  className="text-royal absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                />
              </form>
            </div>

            {/* Recent Posts */}
            <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
              <h2 className="section-label text-navy mb-4">Recent Posts</h2>
              <ul className="space-y-3.5">
                {RECENT_BLOG_POSTS.map((recent) => {
                  const isCurrent = recent.slug === post.slug;
                  return (
                    <li
                      key={recent.slug}
                      className="pb-3.5 border-b border-gray-100 last:pb-0 last:border-b-0"
                    >
                      <a
                        href={recent.route}
                        onClick={(e) => {
                          e.preventDefault();
                          onNavigateRoute(recent.route);
                        }}
                        className={`block text-sm font-semibold transition no-underline font-heading leading-snug ${
                          isCurrent ? 'text-royal' : 'text-navy hover:text-royal'
                        }`}
                      >
                        {recent.title}
                      </a>
                      <p className="text-xs text-charcoal opacity-50 mt-1">{recent.date}</p>
                    </li>
                  );
                })}
              </ul>
            </div>

            {/* Categories */}
            <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
              <h2 className="section-label text-navy mb-4">Categories</h2>
              <ul className="space-y-2">
                {BLOG_CATEGORIES.filter((c) => c.name !== 'All').map((cat) => (
                  <li key={cat.name}>
                    <button
                      type="button"
                      onClick={() => onNavigateBlog({ category: cat.name, query: '' })}
                      className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm font-medium border-0 cursor-pointer transition ${
                        post.category === cat.name
                          ? 'bg-soft-white text-royal font-semibold'
                          : 'bg-transparent text-charcoal hover:bg-soft-white hover:text-navy'
                      }`}
                    >
                      <span className="inline-flex items-center gap-2">
                        <Icon name="tag" size={14} className="text-royal" />
                        <span>{cat.name}</span>
                      </span>
                      <span className="text-xs opacity-60">{cat.count}</span>
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Guidance Card */}
            <div className="bg-navy rounded-2xl p-6 pattern-dots relative overflow-hidden">
              <p className="section-label text-gold mb-2">Academic Guidance</p>
              <h3 className="text-white text-lg font-bold font-heading mb-2 leading-snug">
                Choosing Between CA, ACCA, CFA or Commerce?
              </h3>
              <p className="text-blue-200 opacity-65 text-xs leading-relaxed mb-5">
                Speak directly with our faculty counsellors in Borivali or Andheri East before
                deciding.
              </p>
              <button
                type="button"
                onClick={() => onNavigateHome('#contact')}
                className="w-full btn-gold justify-center"
              >
                <span>Enquire Now</span>
                <Icon name="arrowRight" size={15} strokeWidth={2.2} />
              </button>
            </div>
          </aside>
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
