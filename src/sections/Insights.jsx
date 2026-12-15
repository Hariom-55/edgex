import BlogCard from '../components/BlogCard';
import Icon from '../components/Icon';
import Reveal from '../components/Reveal';
import { FEATURED_ARTICLE, SIDE_ARTICLES } from '../data/insights';
import { scrollToSection } from '../utils/scroll';

export default function Insights({ onNavigateBlog, onNavigateRoute }) {
  return (
    <section id="insights" className="bg-soft-white py-20 md:py-28 px-6 md:px-8">
      <div className="max-w-7xl mx-auto">
        <Reveal className="flex flex-col md:flex-row items-start md:items-end justify-between mb-10">
          <div>
            <div className="flex items-center gap-3 mb-3">
              <div className="gold-line" />
              <span className="section-label text-royal">EdgeX Insights</span>
            </div>
            <h2 className="text-navy text-3xl md:text-4xl font-extrabold leading-tight font-heading">
              Latest From Our
              <br />
              <span className="font-editorial italic text-royal">Knowledge Base</span>
            </h2>
          </div>

          <a
            href="/blog"
            onClick={(e) => {
              e.preventDefault();
              if (onNavigateBlog) {
                onNavigateBlog();
              } else {
                scrollToSection('#insights');
              }
            }}
            className="text-royal text-sm font-semibold flex items-center gap-1 mt-4 md:mt-0 no-underline font-heading hover:opacity-80 transition"
          >
            <span>View All</span>
            <Icon name="arrowRight" size={14} strokeWidth={2} />
          </a>
        </Reveal>

        <Reveal className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <BlogCard article={FEATURED_ARTICLE} featured onNavigate={onNavigateRoute} />

          <div className="space-y-5">
            {SIDE_ARTICLES.map((article) => (
              <BlogCard key={article.id} article={article} onNavigate={onNavigateRoute} />
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
