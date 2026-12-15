import { scrollToSection } from '../utils/scroll';
import Icon from './Icon';

export default function BlogCard({ article, featured = false, onNavigate }) {
  const handleReadClick = (event) => {
    event.preventDefault();
    if (article.href?.startsWith('/') && onNavigate) {
      onNavigate(article.href);
      return;
    }
    scrollToSection(article.href || '#insights');
  };

  if (featured) {
    return (
      <article className="lg:col-span-2 bg-white rounded-2xl overflow-hidden border border-gray-100 card-lift flex flex-col">
        <div className="bg-navy p-8 relative overflow-hidden" style={{ minHeight: '200px' }}>
          <img
            src={article.image}
            alt={article.imageAlt}
            className="absolute inset-0 w-full h-full object-cover pointer-events-none"
          />
          <span
            className="bg-gold text-navy text-xs font-bold px-2.5 py-1 rounded-lg relative z-10 inline-block"
            style={{ fontFamily: 'Inter, sans-serif' }}
          >
            {article.badge}
          </span>
          <div className="mt-24 relative z-10">
            <span className="bg-light-blue text-royal text-xs font-medium px-2.5 py-1 rounded-lg inline-block">
              {article.category}
            </span>
          </div>
        </div>

        <div className="p-7 flex-1 flex flex-col justify-between">
          <div>
            <h3 className="text-navy font-bold text-lg md:text-xl mb-3 font-heading">
              {article.title}
            </h3>
            <p className="text-charcoal opacity-55 text-sm leading-relaxed mb-4">
              {article.excerpt}
            </p>
          </div>
          <div className="flex items-center justify-between">
            <p className="text-charcoal opacity-25 text-xs">{article.meta}</p>
            <a
              href={article.href}
              onClick={handleReadClick}
              className="text-royal text-sm font-semibold no-underline font-heading hover:opacity-80 transition inline-flex items-center gap-1"
            >
              <span>Read</span>
              <Icon name="arrowRight" size={14} strokeWidth={2} />
            </a>
          </div>
        </div>
      </article>
    );
  }

  return (
    <article className="bg-white rounded-2xl p-6 border border-gray-100 card-lift">
      <div className="flex items-start justify-between gap-4">
        <div className="flex-1 min-w-0">
          <span className="bg-light-blue text-royal text-xs font-medium px-2.5 py-1 rounded-lg inline-block">
            {article.category}
          </span>
          <h4 className="text-navy font-bold text-base mt-4 mb-2 font-heading">{article.title}</h4>
          <p className="text-charcoal opacity-45 text-xs mb-3">{article.excerpt}</p>
        </div>

        <img
          src={article.image}
          alt={article.imageAlt}
          className="w-20 h-16 rounded-xl object-contain flex-shrink-0"
          style={{ objectFit: 'contain' }}
        />
      </div>

      <div className="flex items-center justify-between">
        <p className="text-charcoal opacity-25 text-xs">{article.readTime}</p>
        <a
          href={article.href}
          onClick={handleReadClick}
          className="text-royal text-xs font-semibold no-underline font-heading hover:opacity-80 transition inline-flex items-center gap-1"
        >
          <span>Read</span>
          <Icon name="arrowRight" size={12} strokeWidth={2} />
        </a>
      </div>
    </article>
  );
}
