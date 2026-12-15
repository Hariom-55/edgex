import { useMemo, useState } from 'react';
import Icon from '../components/Icon';
import Reveal from '../components/Reveal';
import { ABOUT_COUNSELLING_CTA } from '../data/aboutPageData';
import { BLOG_CATEGORIES, BLOG_POSTS, RECENT_BLOG_POSTS } from '../data/blogPosts';

const POSTS_PER_PAGE = 6;

export default function BlogPage({
  initialQuery = '',
  initialCategory = 'All',
  onSelectPost,
  onNavigateHome,
}) {
  const [searchQuery, setSearchQuery] = useState(initialQuery);
  const [activeCategory, setActiveCategory] = useState(initialCategory);
  const [currentPage, setCurrentPage] = useState(1);

  const filteredPosts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return BLOG_POSTS.filter((post) => {
      const matchesCategory = activeCategory === 'All' || post.category === activeCategory;
      if (!matchesCategory) return false;
      if (!q) return true;
      return (
        post.title.toLowerCase().includes(q) ||
        post.excerpt.toLowerCase().includes(q) ||
        post.topic.toLowerCase().includes(q) ||
        post.category.toLowerCase().includes(q)
      );
    });
  }, [activeCategory, searchQuery]);

  const totalPages = Math.max(1, Math.ceil(filteredPosts.length / POSTS_PER_PAGE));
  const safePage = Math.min(currentPage, totalPages);
  const visiblePosts = filteredPosts.slice(
    (safePage - 1) * POSTS_PER_PAGE,
    safePage * POSTS_PER_PAGE
  );

  const handleCategoryChange = (catName) => {
    setActiveCategory(catName);
    setCurrentPage(1);
  };

  const handleSearchChange = (event) => {
    setSearchQuery(event.target.value);
    setCurrentPage(1);
  };

  const handlePageChange = (pageNum) => {
    setCurrentPage(pageNum);
    const feedEl = document.getElementById('blog-feed');
    if (feedEl) {
      const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      feedEl.scrollIntoView({
        behavior: prefersReducedMotion ? 'auto' : 'smooth',
        block: 'start',
      });
    }
  };

  return (
    <>
      {/* 1. Blog Hero Banner */}
      <section
        id="hero"
        className="gradient-hero pattern-dots relative overflow-hidden flex items-center"
        style={{ minHeight: '68vh' }}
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

        <div className="max-w-4xl mx-auto px-6 md:px-8 w-full pt-36 pb-20 md:pt-40 md:pb-24 relative z-10 text-center">
          <div className="flex items-center justify-center gap-3 mb-5">
            <div className="gold-line-sm" />
            <span className="section-label text-gold" style={{ letterSpacing: '2.5px' }}>
              EdgeX Insights &amp; Articles
            </span>
            <div className="gold-line-sm" />
          </div>

          <h1 className="text-white text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold leading-tight mb-5 font-heading">
            EdgeX Learning{' '}
            <span className="font-editorial italic" style={{ color: 'var(--gold)' }}>
              Blog
            </span>
          </h1>

          <p className="text-blue-200 text-base md:text-lg leading-relaxed opacity-75 max-w-2xl mx-auto">
            Courses, study plans, exam checklists, and career guidance for CA, ACCA, CFA, and
            Commerce students.
          </p>
        </div>
      </section>

      {/* 2. Blog Feed + Sidebar */}
      <section id="blog-feed" className="bg-soft-white py-16 md:py-24 px-6 md:px-8 scroll-mt-20">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Main Posts Column */}
          <div className="lg:col-span-8 space-y-8">
            {/* Category Filter Bar */}
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="flex flex-wrap items-center gap-2">
                {BLOG_CATEGORIES.map((cat) => {
                  const isActive = activeCategory === cat.name;
                  return (
                    <button
                      key={cat.name}
                      type="button"
                      onClick={() => handleCategoryChange(cat.name)}
                      className={`px-4 py-2 rounded-xl text-xs font-semibold font-heading transition cursor-pointer border ${
                        isActive
                          ? 'bg-navy text-gold border-navy shadow-sm'
                          : 'bg-white text-charcoal border-gray-100 hover:border-royal/30 hover:text-navy'
                      }`}
                    >
                      {cat.name} ({cat.count})
                    </button>
                  );
                })}
              </div>

              <p className="text-xs text-charcoal opacity-60">
                Showing {visiblePosts.length} of {filteredPosts.length} articles
              </p>
            </div>

            {/* Post Cards */}
            {visiblePosts.length === 0 ? (
              <div className="bg-white rounded-2xl p-10 border border-gray-100 text-center">
                <p className="text-navy font-bold text-lg font-heading mb-2">
                  No matching articles found
                </p>
                <p className="text-charcoal opacity-60 text-sm mb-5">
                  Try clearing your search or selecting another category.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSearchQuery('');
                    setActiveCategory('All');
                    setCurrentPage(1);
                  }}
                  className="btn-primary"
                >
                  Reset Filters
                </button>
              </div>
            ) : (
              <div className="space-y-8">
                {visiblePosts.map((post) => (
                  <Reveal key={post.slug}>
                    <article className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden card-lift">
                      {/* 2:1 Featured Banner Image */}
                      <a
                        href={post.route}
                        onClick={(e) => {
                          e.preventDefault();
                          onSelectPost(post.route);
                        }}
                        className="block aspect-[2/1] w-full overflow-hidden bg-navy"
                        aria-label={post.title}
                      >
                        <img
                          src={post.image}
                          alt={post.imageAlt}
                          className="w-full h-full object-cover block"
                        />
                      </a>

                      <div className="p-6 md:p-8">
                        {/* Metadata row */}
                        <div className="flex flex-wrap items-center gap-3 text-xs text-charcoal opacity-75 mb-3">
                          <button
                            type="button"
                            onClick={() => handleCategoryChange(post.category)}
                            className="bg-light-blue text-royal font-semibold px-2.5 py-1 rounded-lg border-0 cursor-pointer hover:opacity-85 transition"
                          >
                            {post.category}
                          </button>
                          <span className="bg-soft-white text-navy font-medium px-2.5 py-1 rounded-lg">
                            {post.topic}
                          </span>
                          <span className="inline-flex items-center gap-1.5">
                            <Icon name="calendar" size={13} className="text-royal" />
                            <span>{post.date}</span>
                          </span>
                          <span className="inline-flex items-center gap-1.5">
                            <Icon name="clock" size={13} className="text-royal" />
                            <span>{post.readTime}</span>
                          </span>
                          <span className="inline-flex items-center gap-1.5">
                            <Icon name="eye" size={13} className="text-royal" />
                            <span>{post.views}</span>
                          </span>
                        </div>

                        <h2 className="text-navy text-xl md:text-2xl font-extrabold leading-snug mb-3 font-heading">
                          <a
                            href={post.route}
                            onClick={(e) => {
                              e.preventDefault();
                              onSelectPost(post.route);
                            }}
                            className="text-navy hover:text-royal transition no-underline"
                          >
                            {post.title}
                          </a>
                        </h2>

                        <p className="text-charcoal opacity-70 text-sm md:text-base leading-relaxed mb-5">
                          {post.excerpt}
                        </p>

                        <a
                          href={post.route}
                          onClick={(e) => {
                            e.preventDefault();
                            onSelectPost(post.route);
                          }}
                          className="inline-flex items-center gap-1.5 text-royal hover:text-navy font-heading font-bold text-sm no-underline transition"
                        >
                          <span>Continue Reading</span>
                          <Icon name="arrowRight" size={15} strokeWidth={2.2} />
                        </a>
                      </div>
                    </article>
                  </Reveal>
                ))}
              </div>
            )}

            {/* Pagination */}
            {totalPages > 1 && (
              <nav
                aria-label="Blog pagination"
                className="flex items-center justify-center gap-2 pt-4"
              >
                <button
                  type="button"
                  disabled={safePage <= 1}
                  onClick={() => handlePageChange(safePage - 1)}
                  aria-label="Previous page"
                  className="w-10 h-10 rounded-xl bg-white border border-gray-200 flex items-center justify-center text-navy disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed hover:border-royal transition"
                >
                  <Icon name="chevronLeft" size={16} />
                </button>

                {Array.from({ length: totalPages }, (_, idx) => idx + 1).map((pageNum) => (
                  <button
                    key={pageNum}
                    type="button"
                    onClick={() => handlePageChange(pageNum)}
                    aria-current={safePage === pageNum ? 'page' : undefined}
                    className={`w-10 h-10 rounded-xl font-heading font-bold text-sm border cursor-pointer transition ${
                      safePage === pageNum
                        ? 'bg-navy text-gold border-navy'
                        : 'bg-white text-navy border-gray-200 hover:border-royal'
                    }`}
                  >
                    {pageNum}
                  </button>
                ))}

                <button
                  type="button"
                  disabled={safePage >= totalPages}
                  onClick={() => handlePageChange(safePage + 1)}
                  aria-label="Next page"
                  className="w-10 h-10 rounded-xl bg-white border border-gray-200 flex items-center justify-center text-navy disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed hover:border-royal transition"
                >
                  <Icon name="chevronRight" size={16} />
                </button>
              </nav>
            )}
          </div>

          {/* Sidebar */}
          <aside className="lg:col-span-4 space-y-6 lg:sticky lg:top-24">
            {/* Search */}
            <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
              <h2 className="section-label text-navy mb-4">Search</h2>
              <div className="relative">
                <label htmlFor="blog-search-input" className="sr-only">
                  Search blog articles
                </label>
                <input
                  id="blog-search-input"
                  type="search"
                  value={searchQuery}
                  onChange={handleSearchChange}
                  placeholder="Search articles, CA, CFA, ACCA..."
                  className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-200 text-sm bg-soft-white focus:border-royal focus:outline-none transition"
                />
                <Icon
                  name="search"
                  size={16}
                  className="text-royal absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                />
              </div>
            </div>

            {/* Recent Posts */}
            <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
              <h2 className="section-label text-navy mb-4">Recent Posts</h2>
              <ul className="space-y-3.5">
                {RECENT_BLOG_POSTS.map((recent) => (
                  <li key={recent.slug} className="pb-3.5 border-b border-gray-100 last:pb-0 last:border-b-0">
                    <a
                      href={recent.route}
                      onClick={(e) => {
                        e.preventDefault();
                        onSelectPost(recent.route);
                      }}
                      className="block text-sm font-semibold text-navy hover:text-royal transition no-underline font-heading leading-snug"
                    >
                      {recent.title}
                    </a>
                    <p className="text-xs text-charcoal opacity-50 mt-1">{recent.date}</p>
                  </li>
                ))}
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
                      onClick={() => handleCategoryChange(cat.name)}
                      className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm font-medium border-0 cursor-pointer transition ${
                        activeCategory === cat.name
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

            {/* Guidance Mini Card */}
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
